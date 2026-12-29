const levels = [
  { code: ["🔴", "🔵", "🟢"], hint: "3 symbols ka code unlock karo!" },
  { code: ["⭐", "🔑", "❤️"], hint: "Sahi symbols chuno!" },
  { code: ["🌙", "☀️", "⚡"], hint: "Clues dhyan se dekho!" }
];

let currentLevel = 0;
let attempts = 0;

const symbols = ["🔴", "🔵", "🟢", "⭐", "🔑", "❤️", "🌙", "☀️", "⚡"];
let selected = [];

function startGame() {
  const app = document.getElementById("game");
  if (!app) return;

  app.innerHTML = `
    <h2>Level ${currentLevel + 1}</h2>
    <p>${levels[currentLevel].hint}</p>
    <div id="symbols">
      ${symbols.map(s => `<button onclick="choose('${s}')">${s}</button>`).join("")}
    </div>
    <p id="selected">Your code: —</p>
    <button onclick="checkCode()">Unlock</button>
    <p id="message"></p>
  `;
}

function choose(symbol) {
  if (selected.length >= 3) return;
  selected.push(symbol);
  document.getElementById("selected").textContent =
    "Your code: " + selected.join(" ");
}

function checkCode() {
  const answer = levels[currentLevel].code;
  const message = document.getElementById("message");

  if (selected.length !== 3) {
    message.textContent = "Choose 3 symbols first!";
    return;
  }

  attempts++;

  if (selected.join("|") === answer.join("|")) {
    message.textContent = "Unlocked! 🎉";
    currentLevel = (currentLevel + 1) % levels.length;
  } else {
    message.textContent = "Not correct. Try again!";
  }

  selected = [];
  setTimeout(startGame, 1200);
}

window.addEventListener("load", startGame);
