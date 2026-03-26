const questions = [
  {
    question: "What is JavaScript?",
    options: ["Language", "Library", "Framework", "Tool"],
    answer: "Language"
  },
  {
    question: "Which is loop?",
    options: ["for", "if", "switch", "none"],
    answer: "for"
  },
  {
    question: "Which is not datatype?",
    options: ["Number", "String", "Boolean", "Character"],
    answer: "Character"
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

// load question
function loadQuestion() {
  let q = questions[current];
  questionEl.innerText = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    let btn = document.createElement("div");
    btn.innerText = option;
    btn.classList.add("option");

    btn.onclick = () => checkAnswer(btn, option, q.answer);

    optionsEl.appendChild(btn);
  });
}

// check answer with delay
function checkAnswer(button, selected, correct) {
  let allOptions = document.querySelectorAll(".option");

  // disable all clicks
  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none";
  });

  // correct answer highlight
  allOptions.forEach(opt => {
    if (opt.innerText === correct) {
      opt.style.background = "green";
    }
  });

  // wrong click
  if (selected !== correct) {
    button.style.background = "red";
  } else {
    score++;
  }

  //  delay before next question
  setTimeout(() => {
    current++;

    if (current < questions.length) {
      loadQuestion();
    } else {
      localStorage.setItem("score", score);
      window.location.href = "result.html";
    }

  }, 2000); // 2 second delay
}

// first question load
loadQuestion();