const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const questionContainer = document.getElementById("question-container");
const resultsContainer = document.getElementById("results-container");
const sectionTitle = document.getElementById("section-title");
const timerElement = document.getElementById("timer");

let currentSection = 0;
let currentQuestion = 0;
let userAnswers = [];
let timer;
let timeLeft = 600; // 10 minutes = 600 seconds

// Define sections with 10 questions each
const sections = [
  {
    name: "Arithmetic",
    questions: [
      { question: "5 + 3 = ?", options: ["6", "7", "8", "9"], answer: 2 },
      { question: "12 - 7 = ?", options: ["3", "5", "7", "6"], answer: 1 },
      { question: "9 × 3 = ?", options: ["27", "21", "18", "36"], answer: 0 },
      { question: "15 ÷ 3 = ?", options: ["4", "5", "6", "3"], answer: 1 },
      { question: "7 × 6 = ?", options: ["36", "42", "48", "56"], answer: 1 },
      { question: "100 - 45 = ?", options: ["55", "65", "45", "60"], answer: 0 },
      { question: "8 × 8 = ?", options: ["64", "56", "72", "60"], answer: 0 },
      { question: "14 + 29 = ?", options: ["43", "42", "41", "44"], answer: 0 },
      { question: "81 ÷ 9 = ?", options: ["7", "8", "9", "6"], answer: 1 },
      { question: "50 + 25 = ?", options: ["60", "70", "75", "80"], answer: 2 }
    ]
  },
  {
    name: "Reasoning",
    questions: [
      { question: "If CAT = 3120, then DOG = ?", options: ["4157", "4156", "4147", "4256"], answer: 1 },
      { question: "Find the odd one: Apple, Orange, Mango, Carrot", options: ["Apple", "Orange", "Mango", "Carrot"], answer: 3 },
      { question: "Which number is missing? 2, 4, 8, 16, ?", options: ["18", "24", "32", "36"], answer: 2 },
      { question: "Which is not a direction?", options: ["East", "Left", "West", "North"], answer: 1 },
      { question: "Which shape has 3 sides?", options: ["Square", "Circle", "Triangle", "Pentagon"], answer: 2 },
      { question: "Find the odd: Rose, Lotus, Lily, Mango", options: ["Rose", "Lotus", "Lily", "Mango"], answer: 3 },
      { question: "10, 20, 30, ?", options: ["35", "40", "45", "50"], answer: 1 },
      { question: "What comes after Monday?", options: ["Sunday", "Wednesday", "Tuesday", "Friday"], answer: 2 },
      { question: "Cube has how many faces?", options: ["4", "6", "8", "12"], answer: 1 },
      { question: "Opposite of Hot?", options: ["Cool", "Cold", "Warm", "Freeze"], answer: 1 }
    ]
  },
  {
    name: "Verbal",
    questions: [
      { question: "Synonym of Happy?", options: ["Sad", "Glad", "Angry", "Worried"], answer: 1 },
      { question: "Antonym of Big?", options: ["Large", "Huge", "Small", "Tall"], answer: 2 },
      { question: "Fill in the blank: She ___ playing.", options: ["is", "are", "am", "were"], answer: 0 },
      { question: "Choose correct spelling:", options: ["Recieve", "Receive", "Receeve", "Receve"], answer: 1 },
      { question: "Plural of Child?", options: ["Childs", "Children", "Childrens", "Childer"], answer: 1 },
      { question: "Opposite of Good?", options: ["Bad", "Better", "Worst", "Ugly"], answer: 0 },
      { question: "He ___ a book.", options: ["read", "reads", "reading", "reed"], answer: 1 },
      { question: "Choose verb: Run fast.", options: ["Run", "Fast", "Both", "None"], answer: 0 },
      { question: "Synonym of Smart?", options: ["Clever", "Dull", "Lazy", "Weak"], answer: 0 },
      { question: "Antonym of Near?", options: ["Close", "Far", "Short", "Tiny"], answer: 1 }
    ]
  },
  {
    name: "General Knowledge",
    questions: [
      { question: "Capital of India?", options: ["Delhi", "Mumbai", "Chennai", "Kolkata"], answer: 0 },
      { question: "Largest planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: 2 },
      { question: "Who invented bulb?", options: ["Newton", "Einstein", "Edison", "Tesla"], answer: 2 },
      { question: "National animal of India?", options: ["Lion", "Tiger", "Elephant", "Horse"], answer: 1 },
      { question: "Fastest land animal?", options: ["Tiger", "Cheetah", "Horse", "Leopard"], answer: 1 },
      { question: "Smallest continent?", options: ["Asia", "Australia", "Europe", "Africa"], answer: 1 },
      { question: "PM of India (2025)?", options: ["Modi", "Rahul", "Kejriwal", "Manmohan"], answer: 0 },
      { question: "Taj Mahal built by?", options: ["Akbar", "Shah Jahan", "Aurangzeb", "Babar"], answer: 1 },
      { question: "Sun rises in?", options: ["West", "East", "North", "South"], answer: 1 },
      { question: "How many days in a leap year?", options: ["365", "366", "367", "364"], answer: 1 }
    ]
  }
];

// Start quiz
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  alert(`${sections[currentSection].name} Section Started`);
  startSection();
});

// Start new section
function startSection() {
  sectionTitle.textContent = sections[currentSection].name + " Section";
  currentQuestion = 0;
  userAnswers[currentSection] = [];
  resetTimer();
  startTimer();
  showQuestion();
}

// Show question
function showQuestion() {
  const q = sections[currentSection].questions[currentQuestion];
  questionContainer.innerHTML = `
    <h3>${q.question}</h3>
    ${q.options.map((opt, i) =>
      `<div class="option" onclick="selectAnswer(${i})">${opt}</div>`
    ).join("")}
  `;
}

// Select answer
function selectAnswer(i) {
  userAnswers[currentSection][currentQuestion] = i;
}

// Next button
nextBtn.addEventListener("click", () => {
  if (currentQuestion < sections[currentSection].questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    clearInterval(timer);
    alert(`${sections[currentSection].name} Section Completed!`);
    if (currentSection < sections.length - 1) {
      currentSection++;
      alert(`${sections[currentSection].name} Section Started`);
      startSection();
    } else {
      showResults();
    }
  }
});

// Timer functions
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      alert(`${sections[currentSection].name} Section Time Over!`);
      if (currentSection < sections.length - 1) {
        currentSection++;
        alert(`${sections[currentSection].name} Section Started`);
        startSection();
      } else {
        showResults();
      }
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 600; // reset to 10 minutes
  updateTimer();
}

function updateTimer() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerElement.textContent = `Time Left: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Show results
function showResults() {
  quizScreen.classList.add("hidden");
  resultsScreen.classList.remove("hidden");
  resultsContainer.innerHTML = `<h2>Final Results 🎉</h2>`;

  let grandTotal = 0;
  let grandPossible = 0;

  sections.forEach((section, secIndex) => {
    let secCorrect = 0;
    resultsContainer.innerHTML += `<h3>${section.name}</h3>`;
    section.questions.forEach((q, qIndex) => {
      const userAns = userAnswers[secIndex][qIndex];
      const correct = userAns === q.answer;
      if (correct) secCorrect++;
      resultsContainer.innerHTML += `
        <div>
          <strong>Q: ${q.question}</strong><br>
          ✅ Correct: ${q.options[q.answer]}<br>
          📌 Your: ${userAns !== undefined ? q.options[userAns] : "Not Answered"} 
          ${correct ? "<span class='correct'>✔️</span>" : "<span class='wrong'>❌</span>"}
        </div>
        <hr>
      `;
    });
    resultsContainer.innerHTML += `<p><strong>${section.name} Score:</strong> ${secCorrect}/${section.questions.length}</p><br>`;
    grandTotal += secCorrect;
    grandPossible += section.questions.length;
  });

  resultsContainer.innerHTML += `<h2>Total Score: ${grandTotal}/${grandPossible}</h2>`;
}
