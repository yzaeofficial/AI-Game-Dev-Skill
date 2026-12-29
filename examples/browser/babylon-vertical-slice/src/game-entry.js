import "./style.css";
import { startGame } from "./game.js";

const canvas = document.querySelector("#game-canvas");
const loading = document.querySelector("#loading");
const gameUi = document.querySelector("#game-ui");
const errorPanel = document.querySelector("#error");

startGame(canvas).then(() => {
  loading.hidden = true;
  gameUi.hidden = false;
}).catch(error => {
  console.error(error);
  loading.hidden = true;
  errorPanel.hidden = false;
  errorPanel.textContent = `Unable to start the game: ${error instanceof Error ? error.message : String(error)}`;
});
