import "./style.css";

const startButton = document.querySelector("#start-game");

startButton?.addEventListener("click", () => {
  startButton.disabled = true;
  startButton.textContent = "LOADING…";
  // The game is a separate Vite page entry. No Babylon or Havok modules are
  // requested by this landing page before the player chooses to start.
  window.location.assign("/game.html");
});
