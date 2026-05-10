const buttons = document.querySelectorAll(".choice-btn");
const score = document.getElementById("scorePlayer");
const aiScore = document.getElementById('scoreAi');
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const WIDTH = 1300;
const HEIGHT = 720;

canvas.width = WIDTH;
canvas.height = HEIGHT;

const CHOICE = [
  { name: "gunting", emoji: "✌🏻" },
  { name: "kertas", emoji: "🖐🏻" },
  { name: "batu", emoji: "✊🏻" },
];

let scorePlayer = 0;
let scoreAi = 0;

function getAiChoice() {
  return CHOICE[Math.floor(Math.random() * 3)];
}

function getPlayerChoice(name) {
  return CHOICE.find((c) => c.name === name);
}

function drawArena(playerEmoji, aiEmoji) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = "center";
  // Emoji player
  ctx.font = "100px serif";
  (ctx.fillText(playerEmoji.emoji, 350, 350),
    // Text VS
    (ctx.font = "80px serif"));
  ctx.fillText("VS", 630, 350);

  // Emoji ai
  ctx.font = "100px serif";
  ctx.fillText(aiEmoji.emoji, 900, 350);
}
function scorerCondition(playerChoice) {
  const aiChoice = getAiChoice();

  drawArena(playerChoice, aiChoice);

  switch (aiChoice.name) {
    case "gunting":
      switch (playerChoice.name) {
        case "kertas":
          scoreAi++
          updateScore();
          return "Ai get score";
          break;
        case "batu":
          scorePlayer++;
          updateScore();
          return "Player get score";
          break;
        case "gunting":
          return "Player and ai get draw";
          break;
      }
      break;
    case "kertas":
      switch (playerChoice.name) {
        case "batu":
          scoreAi++;
          updateScore();
          return "Ai get score";
        case "gunting":
          scorePlayer++;
          updateScore();
          return "Player get score";
          break;
        case "kertas":
          return "Player and ai get draw";
          break;
      }
      break;
    case "batu":
      switch (playerChoice.name) {
        case "gunting":
          scoreAi++;
          updateScore();
          return "Ai get score";
        case "kertas":
          scorePlayer++;
          updateScore();
          return "Player get score";
          break;
        case "batu":
          return "Player and ai get draw";
          break;
      }
      break;
  }
}

function updateScore() {
  score.textContent = scorePlayer;
  aiScore.textContent = scoreAi;
}

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const name = e.target.dataset.value;
    const playerChoice = getPlayerChoice(name);

    scorerCondition(playerChoice);
  });
});
