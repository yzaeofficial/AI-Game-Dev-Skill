import "./style.css";

const canvas = document.querySelector("#game-canvas");
const startButton = document.querySelector("#start-game");
const startScreen = document.querySelector("#start-screen");
const gameUi = document.querySelector("#game-ui");
const errorPanel = document.querySelector("#error");

let started = false;

startButton?.addEventListener("click", async () => {
  if (started) return;
  started = true;
  startButton.disabled = true;
  startButton.textContent = "LOADING…";

  try {
    // Load the 3D engine only after an explicit start action. This keeps the
    // first page payload small and avoids compiling physics before it is needed.
    const { startGame } = await import("./game.js");
    await startGame(canvas);
    startScreen.hidden = true;
    gameUi.hidden = false;
  } catch (error) {
    console.error(error);
    started = false;
    startButton.disabled = false;
    startButton.textContent = "TRY AGAIN";
    if (errorPanel) {
      errorPanel.hidden = false;
      errorPanel.textContent = `Unable to start the game: ${error instanceof Error ? error.message : String(error)}`;
    }
  }
});
