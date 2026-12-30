import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { PBRMetallicRoughnessMaterial } from "@babylonjs/core/Materials/PBR/pbrMetallicRoughnessMaterial";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { Scene } from "@babylonjs/core/scene";
// Modular Babylon imports do not register Physics V2 scene/node components automatically.
import "@babylonjs/core/Physics/joinedPhysicsEngineComponent";
import "@babylonjs/core/Physics/v2/physicsEngineComponent";
import { PhysicsShapeType } from "@babylonjs/core/Physics/v2/IPhysicsEnginePlugin";
import { PhysicsAggregate } from "@babylonjs/core/Physics/v2/physicsAggregate";
import { PhysicsCharacterController } from "@babylonjs/core/Physics/v2/characterController";
import { normalizeMovement, clampDeltaSeconds } from "./movement.mjs";

const gravity = new Vector3(0, -9.81, 0);
const down = new Vector3(0, -1, 0);
// CharacterSupportedState.SUPPORTED is the third value in Babylon 9.40.0 (UNSUPPORTED=0, SLIDING=1, SUPPORTED=2).
const CHARACTER_SUPPORTED = 2;
const fragmentsAt = [
  new Vector3(-5, 1.15, 4),
  new Vector3(5, 1.15, 3),
  new Vector3(0, 1.15, -6)
];

function makePbr(scene, name, color, metallic, roughness) {
  const material = new PBRMetallicRoughnessMaterial(name, scene);
  material.baseColor = color;
  material.metallic = metallic;
  material.roughness = roughness;
  return material;
}

function createInput() {
  const keys = new Set();
  const joystick = document.querySelector("#joystick");
  const stick = document.querySelector("#stick");
  const jumpButton = document.querySelector("#jump");
  let pointerId = null;
  let axis = { x: 0, y: 0 };
  let jumpQueued = false;

  const onKeyDown = (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
    if (event.key === " " && !event.repeat) jumpQueued = true;
    keys.add(event.key.toLowerCase());
  };
  const onKeyUp = (event) => keys.delete(event.key.toLowerCase());
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", clear);

  function updateStick(event) {
    const rect = joystick.getBoundingClientRect();
    const radius = rect.width * 0.34;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const length = Math.hypot(dx, dy);
    const scale = length > radius ? radius / length : 1;
    const x = dx * scale;
    const y = dy * scale;
    stick.style.transform = `translate(${x}px, ${y}px)`;
    axis = normalizeMovement(x / radius, -y / radius);
  }

  function onJoyDown(event) {
    if (pointerId !== null) return;
    pointerId = event.pointerId;
    joystick.setPointerCapture(pointerId);
    updateStick(event);
    event.preventDefault();
    event.stopPropagation();
  }
  function onJoyMove(event) {
    if (event.pointerId !== pointerId) return;
    updateStick(event);
    event.preventDefault();
    event.stopPropagation();
  }
  function onJoyUp(event) {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    axis = { x: 0, y: 0 };
    stick.style.transform = "translate(0, 0)";
    event.preventDefault();
    event.stopPropagation();
  }
  function onJump(event) {
    jumpQueued = true;
    event.preventDefault();
  }
  function clear() {
    keys.clear();
    axis = { x: 0, y: 0 };
    pointerId = null;
    jumpQueued = false;
    stick.style.transform = "translate(0, 0)";
  }

  joystick.addEventListener("pointerdown", onJoyDown);
  joystick.addEventListener("pointermove", onJoyMove);
  joystick.addEventListener("pointerup", onJoyUp);
  joystick.addEventListener("pointercancel", onJoyUp);
  joystick.addEventListener("lostpointercapture", onJoyUp);
  jumpButton.addEventListener("pointerdown", onJump);

  return {
    movement() {
      const x = axis.x + (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
      const y = axis.y + (keys.has("w") || keys.has("arrowup") ? 1 : 0) - (keys.has("s") || keys.has("arrowdown") ? 1 : 0);
      return normalizeMovement(x, y);
    },
    consumeJump() {
      const pressed = jumpQueued;
      jumpQueued = false;
      return pressed;
    },
    clear,
    dispose() {
      clear();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clear);
      joystick.removeEventListener("pointerdown", onJoyDown);
      joystick.removeEventListener("pointermove", onJoyMove);
      joystick.removeEventListener("pointerup", onJoyUp);
      joystick.removeEventListener("pointercancel", onJoyUp);
      joystick.removeEventListener("lostpointercapture", onJoyUp);
      jumpButton.removeEventListener("pointerdown", onJump);
    }
  };
}

export async function createGame(engine, canvas, physicsPlugin) {
  const scene = new Scene(engine);
  scene.clearColor.set(0.035, 0.065, 0.07, 1);
  scene.enablePhysics(gravity, physicsPlugin);

  const camera = new ArcRotateCamera("follow-camera", -Math.PI / 2, 1.05, 11, new Vector3(0, 1, 0), scene);
  camera.lowerRadiusLimit = 6;
  camera.upperRadiusLimit = 24;
  camera.wheelPrecision = 55;
  camera.panningSensibility = 0;
  camera.attachControl(canvas, true);

  // Portrait screens need more camera distance to keep the play space readable.
  // Re-evaluate on orientation/viewport changes without disabling manual zoom.
  const updateCameraFraming = () => {
    const aspect = engine.getRenderWidth() / Math.max(1, engine.getRenderHeight());
    camera.radius = aspect < 0.8 ? 24 : 11;
    camera.beta = aspect < 0.8 ? 1.22 : 1.05;
    canvas.dataset.cameraRadius = camera.radius.toFixed(2);
  };
  updateCameraFraming();
  engine.onResizeObservable.add(updateCameraFraming);

  const skyFill = new HemisphericLight("sky-fill", new Vector3(0, 1, 0), scene);
  skyFill.intensity = 0.65;
  const keyLight = new DirectionalLight("sun", new Vector3(-0.45, -1, 0.35), scene);
  keyLight.position = new Vector3(8, 14, -8);
  keyLight.intensity = 2.0;

  const ground = MeshBuilder.CreateGround("ground", { width: 28, height: 28, subdivisions: 2 }, scene);
  const groundMat = makePbr(scene, "earth-pbr", new Color3(0.16, 0.22, 0.17), 0, 0.92);
  ground.material = groundMat;
  new PhysicsAggregate(ground, PhysicsShapeType.BOX, { mass: 0, friction: 0.9 }, scene);

  const stoneMat = makePbr(scene, "stone-pbr", new Color3(0.24, 0.29, 0.3), 0, 0.82);
  for (let i = 0; i < 10; i += 1) {
    const angle = (i / 10) * Math.PI * 2;
    const rock = MeshBuilder.CreateBox(`boundary-rock-${i}`, { width: 1.2, height: 1.3, depth: 1.2 }, scene);
    rock.position.set(Math.cos(angle) * 12, 0.65, Math.sin(angle) * 12);
    rock.rotation.y = angle * 0.37;
    rock.material = stoneMat;
    new PhysicsAggregate(rock, PhysicsShapeType.BOX, { mass: 0, friction: 0.85 }, scene);
  }

  const playerMat = makePbr(scene, "traveler-pbr", new Color3(0.22, 0.48, 0.42), 0, 0.68);
  const player = MeshBuilder.CreateCapsule("traveler", { height: 1.8, radius: 0.42, tessellation: 12 }, scene);
  player.material = playerMat;
  player.isPickable = false;

  const controller = new PhysicsCharacterController(new Vector3(0, 1.05, 0), {
    capsuleHeight: 1.8,
    capsuleRadius: 0.42
  }, scene);
  controller.maxSlopeCosine = Math.cos(Math.PI / 3);
  controller.maxStepHeight = 0.28;

  const fragmentMat = new StandardMaterial("fragment-glow", scene);
  fragmentMat.diffuseColor = new Color3(0.12, 0.5, 0.42);
  fragmentMat.emissiveColor = new Color3(0.15, 0.95, 0.72);
  const fragments = fragmentsAt.map((position, index) => {
    const mesh = MeshBuilder.CreateSphere(`fragment-${index + 1}`, { diameter: 0.55, segments: 12 }, scene);
    mesh.position.copyFrom(position);
    mesh.material = fragmentMat;
    mesh.isPickable = false;
    return mesh;
  });

  const input = createInput();
  const counter = document.querySelector("#counter");
  const message = document.querySelector("#message");
  let collected = 0;
  let finished = false;

  function update(deltaMilliseconds) {
    const dt = clampDeltaSeconds(deltaMilliseconds);
    const support = controller.checkSupport(dt, down);
    const movement = input.movement();

    const cameraForward = camera.getTarget().subtract(camera.position);
    cameraForward.y = 0;
    cameraForward.normalize();
    const cameraRight = camera.getDirection(Vector3.Right());
    cameraRight.y = 0;
    cameraRight.normalize();

    const desired = cameraRight.scale(movement.x).add(cameraForward.scale(movement.y));
    if (desired.lengthSquared() > 1) desired.normalize();
    const velocity = controller.getVelocity().clone();
    velocity.x = desired.x * 4.6;
    velocity.z = desired.z * 4.6;

    if (input.consumeJump() && support.supportedState === CHARACTER_SUPPORTED) {
      velocity.y = 6.2;
    }
    controller.setVelocity(velocity);
    controller.integrate(dt, support, gravity);

    const position = controller.getPosition();
    canvas.dataset.playerX = position.x.toFixed(3);
    canvas.dataset.playerZ = position.z.toFixed(3);
    player.position.copyFrom(position);
    player.position.y -= 0.02;
    if (desired.lengthSquared() > 0.02) player.rotation.y = Math.atan2(desired.x, desired.z);
    camera.setTarget(new Vector3(position.x, position.y + 0.55, position.z));

    for (let i = fragments.length - 1; i >= 0; i -= 1) {
      if (Vector3.DistanceSquared(position, fragments[i].position) < 1.35) {
        fragments[i].dispose();
        fragments.splice(i, 1);
        collected += 1;
        counter.textContent = `${collected} / 3`;
      }
    }
    if (collected === 3 && !finished) {
      finished = true;
      message.textContent = "All fragments restored. Slice complete.";
      document.querySelector("#objective").textContent = "The grove is whole";
    }
    for (const fragment of fragments) fragment.rotation.y += dt * 1.3;
  }

  let renderedFrames = 0;
  scene.onAfterRenderObservable.add(() => {
    renderedFrames += 1;
    canvas.dataset.renderedFrames = String(renderedFrames);
  });

  return {
    update,
    render() {
      scene.render();
    },
    clearInput: input.clear,
    dispose() {
      engine.onResizeObservable.removeCallback(updateCameraFraming);
      input.dispose();
      controller.dispose();
      scene.dispose();
    }
  };
}
