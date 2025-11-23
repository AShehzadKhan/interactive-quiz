// Quiz state

let currentQuestionIndex = 0;
let userAnswers = Array(quizQuestions.length).fill(null);
let submittedAnswers = Array(quizQuestions.length).fill(false);
let score = 0;

// DOM Elements

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const submitBtn = document.getElementById("submit-btn");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");
const scoreValue = document.getElementById("score-value");
const correctBar = document.getElementById("correct-bar");
const wrongBar = document.getElementById("wrong-bar");

// Event Listeners

submitBtn.addEventListener("click", submitAnswer);

// Initialize the quiz

showQuestion();

// Functions

function showQuestion() {
  const question = quizQuestions[currentQuestionIndex];
  questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${
    quizQuestions.length
  }`;
  questionText.textContent = question.question;

  optionsContainer.innerHTML = "";
  question.options.forEach((option, index) => {
    const optionElement = document.createElement("div");
    optionElement.classList.add("option");
    if (userAnswers[currentQuestionIndex] === index) {
      optionElement.classList.add("selected");
    }
    optionElement.textContent = option;
    optionElement.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(optionElement);
  });

  // Update submit button

  if (submittedAnswers[currentQuestionIndex]) {
    submitBtn.disabled = true;
    showAnswerFeedback();
  } else {
    submitBtn.disabled = userAnswers[currentQuestionIndex] === null;
  }

  feedback.textContent = "";
}

function selectOption(optionIndex) {
  if (submittedAnswers[currentQuestionIndex]) return;

  userAnswers[currentQuestionIndex] = optionIndex;
  showQuestion();
}

function submitAnswer() {
  if (userAnswers[currentQuestionIndex] === null) return;

  submittedAnswers[currentQuestionIndex] = true;
  submitBtn.disabled = true;
  showAnswerFeedback();

  // Automatically move to next question after a delay

  setTimeout(() => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex++;
      showQuestion();
      updateProgress();
    } else {
      showResults();
    }
  }, 1000);
}

function showAnswerFeedback() {
  const question = quizQuestions[currentQuestionIndex];
  const userAnswer = userAnswers[currentQuestionIndex];
  const isCorrect = userAnswer === question.correctAnswer;

  // Update option styling immediately

  const options = optionsContainer.querySelectorAll(".option");
  options.forEach((option, index) => {
    if (index === question.correctAnswer) {
      option.classList.add("correct");
    } else if (index === userAnswer && !isCorrect) {
      option.classList.add("wrong");
    }
  });

  // Show feedback message immediately

  if (isCorrect) {
    feedback.textContent = "Correct! Well done.";
    feedback.className = "feedback correct-feedback";
    score++;
  } else {
    feedback.textContent = `Incorrect. The correct answer is: ${
      question.options[question.correctAnswer]
    }`;
    feedback.className = "feedback wrong-feedback";
  }
}

function updateProgress() {
  const progressPercentage =
    ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progress.style.width = `${progressPercentage}%`;
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  scoreValue.textContent = `${score}/${quizQuestions.length}`;
}