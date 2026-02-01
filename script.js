const questions = [
  {
    question: "What is the biggest animal in the world?",
    options: [
      { text: "Elephant", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Giraffe", correct: false },
      { text: "Shark", correct: false }
    ]
  },
  {
    question: "Which planet is called the Red Planet?",
    options: [
      { text: "Earth", correct: false },
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false }
    ]
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    options: [
      { text: "Tiger", correct: false },
      { text: "Elephant", correct: false },
      { text: "Lion", correct: true },
      { text: "Bear", correct: false }
    ]
  },
  {
    question: "How many days are there in one week?",
    options: [
      { text: "Five", correct: false },
      { text: "Six", correct: false },
      { text: "Seven", correct: true },
      { text: "Eight", correct: false }
    ]
  },
  {
    question: "Which bird cannot fly?",
    options: [
      { text: "Eagle", correct: false },
      { text: "Sparrow", correct: false },
      { text: "Penguin", correct: true },
      { text: "Parrot", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;
let quizFinished = false;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quizFinished = false;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  optionsElement.innerHTML = "";
  nextButton.style.display = "none";

  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.innerHTML = option.text;
    button.classList.add("btn");
    button.dataset.correct = option.correct;
    button.addEventListener("click", selectAnswer);
    optionsElement.appendChild(button);
  });
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    score++;
    selectedButton.style.backgroundColor = "green";
  } else {
    selectedButton.style.backgroundColor = "red";
  }

  Array.from(optionsElement.children).forEach(button => {
    button.disabled = true;
    if (button.dataset.correct === "true") {
      button.style.backgroundColor = "green";
    }
  });

  nextButton.style.display = "block";
}

function showScore() {
  optionsElement.innerHTML = "";
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
  quizFinished = true;
}

nextButton.addEventListener("click", () => {
  if (quizFinished) {
    startQuiz();
  } else {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }
});

startQuiz();
