const loginScreen = document.getElementById("login-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const loginForm = document.getElementById("login-form");
const playerNameInput = document.getElementById("player-name");
const playerDisplay = document.getElementById("player-display");
const playerFinal = document.getElementById("final-player");
const questionCount = document.getElementById("question-count");
const questionText = document.getElementById("question-text");
const scoreDisplay = document.getElementById("score");
const feedback = document.getElementById("feedback");
const finalScoreEl = document.getElementById("final-score");
const finalMessage = document.getElementById("final-message");
const playAgainButton = document.getElementById("play-again");
const answerButtons = Array.from(document.querySelectorAll(".answer-btn"));

const TOTAL_QUESTIONS = 10;
const SCORE_CORRECT = 20;
const SCORE_WRONG = -10;

const questions = [
  { text: "8 + 5 = ?", answer: 13 },
  { text: "12 - 7 = ?", answer: 5 },
  { text: "6 × 4 = ?", answer: 24 },
  { text: "18 ÷ 3 = ?", answer: 6 },
  { text: "9 + 7 = ?", answer: 16 },
  { text: "15 - 9 = ?", answer: 6 },
  { text: "5 × 5 = ?", answer: 25 },
  { text: "20 ÷ 4 = ?", answer: 5 },
  { text: "7 + 6 = ?", answer: 13 },
  { text: "14 - 8 = ?", answer: 6 }
];

let currentQuestionIndex = 0;
let score = 0;
let playerName = "";

function setActiveScreen(screen) {
  loginScreen.classList.toggle("active", screen === "login");
  gameScreen.classList.toggle("active", screen === "game");
  resultScreen.classList.toggle("active", screen === "result");
}

function shuffle(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  feedback.textContent = "";
  scoreDisplay.textContent = score;
  updateQuestion();
  setActiveScreen("game");
}

function getAnswerOptions(correct) {
  const options = new Set([correct]);
  while (options.size < 4) {
    const variation = correct + Math.floor(Math.random() * 11) - 5;
    options.add(Math.max(0, variation));
  }
  return shuffle(Array.from(options));
}

function updateQuestion() {
  const question = questions[currentQuestionIndex];
  questionText.textContent = question.text;
  questionCount.textContent = `${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
  const options = getAnswerOptions(question.answer);

  answerButtons.forEach((button, index) => {
    button.textContent = options[index];
    button.disabled = false;
    button.classList.remove("correct", "wrong");
  });
}

function endGame() {
  playerFinal.textContent = `${playerName}`;
  finalScoreEl.textContent = score;
  const message = score >= 120
    ? "🎉 Hebat! Anda benar-benar seorang Math Master!"
    : score >= 60
    ? "🎉 Selamat! Anda sudah menjawab dengan sangat baik."
    : "😔 Yahhh, sayang sekali Anda kurang teliti.";
  finalMessage.textContent = message;
  setActiveScreen("result");
}

function handleAnswer(choice) {
  const question = questions[currentQuestionIndex];
  const isCorrect = Number(choice.textContent) === question.answer;
  if (isCorrect) {
    score += SCORE_CORRECT;
    feedback.textContent = "🎉 Selamat! Jawaban Anda benar.";
    feedback.className = "feedback correct";
  } else {
    score += SCORE_WRONG;
    feedback.textContent = "😔 Yahhh, sayang sekali Anda kurang teliti.";
    feedback.className = "feedback wrong";
  }
  scoreDisplay.textContent = score;
  answerButtons.forEach((button) => (button.disabled = true));

  setTimeout(() => {
    currentQuestionIndex += 1;
    if (currentQuestionIndex >= TOTAL_QUESTIONS) {
      endGame();
    } else {
      updateQuestion();
    }
  }, 1100);
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameValue = playerNameInput.value.trim();
  if (nameValue) {
    playerName = nameValue;
    playerDisplay.textContent = playerName;
    startGame();
  }
});

answerButtons.forEach((button) => {
  button.addEventListener("click", () => handleAnswer(button));
});

playAgainButton.addEventListener("click", () => {
  playerNameInput.value = playerName;
  startGame();
  setActiveScreen("game");
});

setActiveScreen("login");
