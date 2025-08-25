// Quiz Sections & Questions
const quizSections = [
  {
    name: "Arithmetic Problems",
    questions: [
      { question: "12 + 8 = ?", options: ["18", "20", "22", "24"], answer: 1 },
      { question: "50 ÷ 5 = ?", options: ["5", "10", "15", "20"], answer: 1 },
      { question: "15 × 3 = ?", options: ["35", "40", "45", "50"], answer: 2 },
      { question: "81 - 36 = ?", options: ["35", "45", "55", "65"], answer: 1 },
      { question: "Square root of 144?", options: ["10", "11", "12", "13"], answer: 2 },
      { question: "7² = ?", options: ["42", "48", "49", "56"], answer: 2 },
      { question: "25% of 200?", options: ["25", "40", "50", "60"], answer: 2 },
      { question: "100 ÷ 4 = ?", options: ["20", "25", "30", "40"], answer: 1 },
      { question: "9 × 8 = ?", options: ["64", "72", "81", "96"], answer: 1 },
      { question: "Cube of 3?", options: ["6", "9", "18", "27"], answer: 3 },
    ]
  },
  {
    name: "Reasoning Problems",
    questions: [
      { question: "Find the odd one: Cat, Dog, Lion, Car", options: ["Cat", "Dog", "Lion", "Car"], answer: 3 },
      { question: "If A=1, B=2, then Z=?", options: ["24", "25", "26", "27"], answer: 2 },
      { question: "What comes next: 2, 4, 8, 16, ?", options: ["18", "24", "30", "32"], answer: 3 },
      { question: "Which is different: Circle, Square, Triangle, Apple", options: ["Circle", "Square", "Triangle", "Apple"], answer: 3 },
      { question: "If 2+2=8, 3+3=18, then 4+4=?", options: ["16", "24", "32", "64"], answer: 1 },
      { question: "Mirror image of WEST is?", options: ["TSEW", "WSET", "SEWT", "TWES"], answer: 0 },
      { question: "Odd one: Rose, Lotus, Lily, Mango", options: ["Rose", "Lotus", "Lily", "Mango"], answer: 3 },
      { question: "If 1=5, 2=10, then 3=?", options: ["12", "15", "18", "20"], answer: 1 },
      { question: "Complete: A, C, E, G, ?", options: ["H", "I", "J", "K"], answer: 1 },
      { question: "Find missing: 5, 10, 20, 40, ?", options: ["60", "70", "80", "100"], answer: 2 },
    ]
  },
  {
    name: "Verbal Questions",
    questions: [
      { question: "Synonym of 'Happy'?", options: ["Sad", "Joyful", "Angry", "Upset"], answer: 1 },
      { question: "Opposite of 'Cold'?", options: ["Hot", "Warm", "Cool", "Ice"], answer: 0 },
      { question: "Choose correct spelling:", options: ["Enviroment", "Environment", "Envaironment", "Enviorement"], answer: 1 },
      { question: "'He ___ going to school.'", options: ["is", "are", "were", "be"], answer: 0 },
      { question: "Plural of 'Child'?", options: ["Childs", "Children", "Childes", "Childer"], answer: 1 },
      { question: "Antonym of 'Fast'?", options: ["Quick", "Slow", "Rapid", "Speed"], answer: 1 },
      { question: "Fill in blank: 'I ___ tea.'", options: ["like", "likes", "liking", "liked"], answer: 0 },
      { question: "Choose noun: 'She sings beautifully.'", options: ["She", "sings", "beautifully", "None"], answer: 0 },
      { question: "Which word is adjective?", options: ["Happy", "Run", "Eat", "Sing"], answer: 0 },
      { question: "Correct sentence:", options: ["He go school", "He goes school", "He goes to school", "He go to school"], answer: 2 },
    ]
  },
  {
    name: "General Knowledge",
    questions: [
      { question: "Capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: 1 },
      { question: "Largest planet?", options: ["Mars", "Jupiter", "Saturn", "Earth"], answer: 1 },
      { question: "Who wrote Ramayana?", options: ["Valmiki", "Tulsidas", "Veda Vyasa", "Kalidas"], answer: 0 },
      { question: "National bird of India?", options: ["Crow", "Parrot", "Peacock", "Eagle"], answer: 2 },
      { question: "First President of India?", options: ["Nehru", "Rajendra Prasad", "Abdul Kalam", "S. Radhakrishnan"], answer: 1 },
      { question: "Taj Mahal is in?", options: ["Delhi", "Agra", "Jaipur", "Lucknow"], answer: 1 },
      { question: "Sun rises in?", options: ["West", "North", "East", "South"], answer: 2 },
      { question: "Olympics held every?", options: ["2 years", "3 years", "4 years", "5 years"], answer: 2 },
      { question: "Father of Computer?", options: ["Charles Babbage", "Newton", "Edison", "Einstein"], answer: 0 },
      { question: "Currency of Japan?", options: ["Yuan", "Dollar", "Yen", "Won"], answer: 2 },
    ]
  }
];

let currentSection = 0, currentQ = 0;
let userAnswers = [];
let timeLeft = 300; // 5 minutes
let timerInterval;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("startBtn");
const sectionHeading = document.getElementById("section-heading");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const timer = document.getElementById("timer");
const scoreText = document.getElementById("score");
const answersDiv = document.getElementById("answers");

startBtn.addEventListener("click", ()=>{
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
  startTimer();
});

function startTimer(){
  timerInterval = setInterval(()=>{
    let mins = Math.floor(timeLeft/60);
    let secs = timeLeft % 60;
    timer.textContent = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
    if(timeLeft<=0){
      clearInterval(timerInterval);
      endQuiz();
    }
    timeLeft--;
  },1000);
}

function loadQuestion(){
  const section = quizSections[currentSection];
  const q = section.questions[currentQ];
  sectionHeading.textContent = section.name;
  questionText.textContent = `Q${currentQ+1}. ${q.question}`;
  optionsList.innerHTML = "";
  q.options.forEach((opt,i)=>{
    const li = document.createElement("li");
    li.textContent = opt;
    if(userAnswers[`${currentSection}-${currentQ}`]===i){ li.classList.add("selected"); }
    li.onclick=()=>selectOption(i);
    optionsList.appendChild(li);
  });
  prevBtn.disabled = currentSection===0 && currentQ===0;
  nextBtn.disabled = currentSection===quizSections.length-1 && currentQ===section.questions.length-1;
}

function selectOption(i){
  userAnswers[`${currentSection}-${currentQ}`] = i;
  loadQuestion();
}

prevBtn.onclick=()=>{
  if(currentQ>0){ currentQ--; }
  else if(currentSection>0){ currentSection--; currentQ = quizSections[currentSection].questions.length-1; }
  loadQuestion();
};

nextBtn.onclick=()=>{
  if(currentQ<quizSections[currentSection].questions.length-1){ currentQ++; }
  else if(currentSection<quizSections.length-1){ currentSection++; currentQ=0; }
  loadQuestion();
};

submitBtn.onclick=endQuiz;

function endQuiz(){
  clearInterval(timerInterval);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  let score=0;
  answersDiv.innerHTML="";
  quizSections.forEach((section,si)=>{
    const h=document.createElement("h3");
    h.textContent=section.name;
    h.style.color="#facc15";
    answersDiv.appendChild(h);
    section.questions.forEach((q,qi)=>{
      const div=document.createElement("div");
      const userAns=userAnswers[`${si}-${qi}`];
      div.innerHTML=`<strong>Q${qi+1}. ${q.question}</strong><br>
      ✅ Correct: ${q.options[q.answer]}<br>
      📌 Your Answer: ${q.options[userAns] || "Not Answered"}`;
      if(userAns===q.answer){score++;}
      answersDiv.appendChild(div);
      answersDiv.appendChild(document.createElement("hr"));
    });
  });
  scoreText.textContent=`You scored ${score} out of ${quizSections.reduce((a,s)=>a+s.questions.length,0)}`;
}
