import { Engine } from "@babylonjs/core/Engines/engine";
import { HavokPlugin } from "@babylonjs/core/Physics/v2/Plugins/havokPlugin";
import havokWasmUrl from "@babylonjs/havok/lib/esm/HavokPhysics.wasm?url";
import { createGame } from "./world.js";

export async function startGame(canvas) {
  if (!canvas) throw new Error("Game canvas was not found.");

  const engine = new Engine(canvas, true, {
    stencil: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  }, true);

  let game;
  try {
    // Keep the large physics WASM glue out of the initial page and load it only
    // when the player starts the game.
    const [{ default: HavokPhysics }] = await Promise.all([
      import("@babylonjs/havok")
    ]);
    const havokInstance = await HavokPhysics({ locateFile: () => havokWasmUrl });
    const physicsPlugin = new HavokPlugin(true, havokInstance);
    game = await createGame(engine, canvas, physicsPlugin);

    engine.runRenderLoop(() => {
      game.update(engine.getDeltaTime());
      game.render();
    });
    const onResize = () => engine.resize();
    const onVisibility = () => {
      if (document.hidden) game.clearInput();
    };
    const dispose = () => {
      game?.dispose();
      engine.stopRenderLoop();
      engine.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", dispose, { once: true });
    return { dispose };
  } catch (error) {
    game?.dispose();
    engine.dispose();
    throw error;
  }
}
