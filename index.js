let secretWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
let correctGuess = 0;
const maxAttempts = 6;

const wordInput = document.getElementById("secret-word");
const startButton = document.getElementById("start-game");
const setupSection = document.getElementById("setup-section");
const gameSection = document.getElementById("game-section");

const wordDisplay = document.getElementById("word-display");
const wrongCount = document.getElementById("wrong-count");
const Keyboard = document.getElementById("keyboard");
const gameMessage = document.getElementById("game-message");

let currentSetter = 1;
let currentGuesser = 2;

const player1Score = document.getElementById("player1-score");
const player2Score = document.getElementById("player2-score");

let scores = {
  player1: 0,
  player2: 0,
};

const playerTurn = document.getElementById("player-turn");
function displayWord() {
  let display = "";
  for (let letter of secretWord) {
    if (guessedLetters.includes(letter)) {
      display += letter + " ";
    } else {
      display += "_ ";
    }
  }

  wordDisplay.textContent = display;
}

function createKeyboard() {
  Keyboard.innerHTML = "";
  for (let i = 0; i < 26; i++) {
    let letter = String.fromCharCode("A".charCodeAt(0) + i);

    let button = document.createElement("button");
    button.textContent = letter;
    button.classList.add("letter-btn");

    button.addEventListener("click", function () {
      handleGuess(letter, button);
    });

    Keyboard.appendChild(button);
  }
}

function handleGuess(letter, button) {
  if (guessedLetters.includes(letter)) {
    return;
  }

  guessedLetters.push(letter);

  button.disabled = true;

  if (secretWord.includes(letter)) {
    gameMessage.textContent = "Correct Guess!";
    for (let alphabet of secretWord) {
      if (alphabet == letter) {
        correctGuess++;
      }
    }
  } else {
    wrongGuesses++;
    updateHangman();
    gameMessage.textContent = "Think Again!";
  }

  displayWord();

  wrongCount.textContent = wrongGuesses;
  if (wrongGuesses >= maxAttempts || correctGuess == secretWord.length) {
    checkGameStatus();
  }
}

function checkGameStatus() {
  if (!wordDisplay.textContent.includes("_")) {
    gameMessage.textContent = "Congratulations! u Won ";
    updateScore();
    endGame();
  } else {
    gameMessage.textContent = "You Have Failed to Guess!";
    endGame();
  }
}

function endGame() {
  const buttons = Keyboard.querySelectorAll("button");
  buttons.forEach(function (button) {
    button.disabled = true;
  });
  switchPlayers();
}

function switchPlayers() {
  let temp = currentGuesser;
  currentGuesser = currentSetter;
  currentSetter = temp;

  playerTurn.textContent = `Player ${currentSetter}: Enter the secret word`;
}

function updateHangman() {
  const parts = document.querySelectorAll(".hangman-part");

  for (let i = 0; i < wrongGuesses; i++) {
    parts[i].style.visibility = "visible";
  }
}

function updateScore() {
  if (currentGuesser == 1) {
    let val = 1 + scores.player1;
    scores.player1 = val;
    player1Score.textContent = val;
  } else {
    let val = 1 + scores.player2;
    scores.player2 = val;
    player2Score.textContent = val;
  }
}

startButton.addEventListener("click", function () {
  secretWord = wordInput.value.toUpperCase().trim();

  if (!/^[A-Z]+$/.test(secretWord)) {
    alert("Please enter a valid word which consists only english alphabets!");
    wordInput.value = "";
    return;
  }

  guessLetters = [];
  wrongGuesses = 0;
  updateHangman();
  correctGuess = 0;
  setupSection.hidden = true;
  gameSection.hidden = false;

  wrongCount.content = wrongGuesses;

  console.log("Game started!");
  console.log("Secret word", secretWord);

  displayWord();
  createKeyboard();
});
