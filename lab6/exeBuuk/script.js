// Questions Array: stores the questions, options, and the correct answer
// (Generated once as a fixed math question bank, then shuffled by shuffleQuestions())
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildOptions(answer) {
  const opts = new Set([answer]);
  while (opts.size < 4) {
    const offset = randInt(-5, 5);
    const candidate = answer + offset;
    if (candidate !== answer) opts.add(candidate);
  }
  return [...opts].map(String);
}

function buildQuestionBank(count) {
  const ops = ["+", "-", "*", "/"];
  const list = [];

  for (let i = 0; i < count; i++) {
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, answer, questionText;

    if (op === "+") {
      a = randInt(1, 50);
      b = randInt(1, 50);
      answer = a + b;
      questionText = `${a} + ${b} = ?`;
    } else if (op === "-") {
      a = randInt(1, 50);
      b = randInt(1, 50);
      if (b > a) [a, b] = [b, a];
      answer = a - b;
      questionText = `${a} - ${b} = ?`;
    } else if (op === "*") {
      a = randInt(1, 12);
      b = randInt(1, 12);
      answer = a * b;
      questionText = `${a} × ${b} = ?`;
    } else {
      b = randInt(1, 12);
      answer = randInt(1, 12);
      a = b * answer;
      questionText = `${a} ÷ ${b} = ?`;
    }

    list.push({
      question: questionText,
      options: buildOptions(answer),
      answer: String(answer)
    });
  }

  return list;
}


const questions = buildQuestionBank(10);

const TIME_PER_QUESTION = 15;

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let answered = false;
let quizFinished = false;

// Get elements from HTML
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quizBox = document.getElementById("quiz-box");
const questionNumber = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const actionBtn = document.getElementById("action-btn");
const scoreEl = document.getElementById("score");

// Randomly shuffles the questions (Fisher-Yates)
function shuffleQuestions() {
  currentQuestions = [...questions];
  for (let i = currentQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }
}

// Sets a countdown timer for each question
function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = `Time: ${timeLeft}s`;

  timerId = setInterval(function () {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      checkAnswer(true); // time's up
    }
  }, 1000);
}

// Displays the current question and answer options
function displayQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  actionBtn.textContent = "Submit";

  const q = currentQuestions[currentIndex];
  questionNumber.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;
  questionText.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(function (option) {
    const label = document.createElement("label");
    label.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = option;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(option));
    optionsEl.appendChild(label);
  });
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer(timedOut = false) {
  if (answered) return;

  const selected = document.querySelector('input[name="answer"]:checked');

  if (!selected && !timedOut) {
    alert("Please select an answer first.");
    return;
  }

  clearInterval(timerId);
  answered = true;

  const correctAnswer = currentQuestions[currentIndex].answer;
  const labels = document.querySelectorAll(".option");

  labels.forEach(function (label) {
    const input = label.querySelector("input");
    input.disabled = true;

    if (input.value === correctAnswer) {
      label.classList.add("correct");
    } else if (selected && input === selected) {
      label.classList.add("wrong");
    }
  });

  if (timedOut && !selected) {
    feedbackEl.textContent = `Time's up! The correct answer is ${correctAnswer}.`;
    feedbackEl.className = "wrong-text";
  } else if (selected.value === correctAnswer) {
    score++;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "correct-text";
  } else {
    feedbackEl.textContent = `Incorrect. The correct answer is ${correctAnswer}.`;
    feedbackEl.className = "wrong-text";
  }

  scoreEl.textContent = `Score: ${score}`;

  actionBtn.textContent =
    currentIndex === currentQuestions.length - 1 ? "Finish" : "Next Question";
}

// Moves to the next question, resets the timer and updates the score
function nextQuestion() {
  currentIndex++;

  if (currentIndex < currentQuestions.length) {
    displayQuestion();
    startTimer();
  } else {
    endQuiz();
  }
}

// Shows the final score
function endQuiz() {
  clearInterval(timerId);
  quizFinished = true;
  quizBox.classList.add("hidden");
  feedbackEl.textContent = "Quiz completed!";
  feedbackEl.className = "correct-text";
  scoreEl.textContent = `Final Score: ${score} / ${currentQuestions.length}`;
  actionBtn.textContent = "Restart Quiz";
}

// Starts the quiz: shuffle, display first question, start timer
function startQuiz() {
  score = 0;
  currentIndex = 0;
  quizFinished = false;
  scoreEl.textContent = "Score: 0";

  shuffleQuestions();

  startScreen.classList.add("hidden");
  quizBox.classList.remove("hidden");
  actionBtn.classList.remove("hidden");

  displayQuestion();
  startTimer();
}

// Button events
startBtn.addEventListener("click", startQuiz);

actionBtn.addEventListener("click", function () {
  if (quizFinished) {
    startQuiz();
  } else if (answered) {
    nextQuestion();
  } else {
    checkAnswer();
  }
});