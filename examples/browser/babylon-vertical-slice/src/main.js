import { Engine } from "@babylonjs/core/Engines/engine";
import { HavokPlugin } from "@babylonjs/core/Physics/v2/Plugins/havokPlugin";
import HavokPhysics from "@babylonjs/havok";
import { createGame } from "./world.js";
import "./style.css";

const canvas = document.querySelector("#game-canvas");
const errorPanel = document.querySelector("#error");

async function start() {
  if (!canvas) throw new Error("Game canvas was not found.");

  const engine = new Engine(canvas, true, {
    stencil: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  }, true);

  try {
    const havokInstance = await HavokPhysics();
    const physicsPlugin = new HavokPlugin(true, havokInstance);
    const game = await createGame(engine, canvas, physicsPlugin);

    engine.runRenderLoop(() => game.update(engine.getDeltaTime()));
    window.addEventListener("resize", () => engine.resize(), { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) game.clearInput();
    });

    window.addEventListener("pagehide", () => {
      game.dispose();
      engine.stopRenderLoop();
      engine.dispose();
    }, { once: true });
  } catch (error) {
    engine.dispose();
    throw error;
  }
}

start().catch((error) => {
  console.error(error);
  if (errorPanel) {
    errorPanel.hidden = false;
    errorPanel.textContent = `Unable to start the game: ${error instanceof Error ? error.message : String(error)}`;
  }
});
