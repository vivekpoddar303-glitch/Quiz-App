console.log("JS loaded");


const questions = [
    {
        question: "Q1. HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "None",
        ],
        answer: 0,
    },
    {
        question: "Q2. Which tag is used for the largest heading?",
        options: ["<h6>", "<heading>", "<head>", "<h1>"],
        answer: 3,
    },
    {
        question: "Q3. CSS stands for?",
        options: [  
            "Color Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Computer Style Sheet",
        ],
    answer: 1,
    },
    {
        question: "Q4. Which property is used to change text color in CSS?",
        options: ["font-color", "text-color", "color", "fgcolor"],
        answer: 2,
    },
    {
        question: "Q5. Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "/* */", "#"],
        answer: 1,
    },
    {
        question: "Q6. Which keyword is used to declare a variable in JS?",
        options: ["var", "int", "string", "float"],
        answer: 0,
    },
    {
        question: "Q7. Which method is used to print in console?",
        options: [
            "print()",
            "console.log()",
            "log.console()",
            "display()",
        ],
        answer: 1,
    },
    {
        question: "Q8. Which HTML tag is used for links?",
        options: ["<link>", "<url>", "<href>", "<a>"],
        answer: 3,
    },
    {
        question: "Q9. Which data type is NOT primitive in JS?",
        options: ["String", "Number", "Object", "Boolean"],
        answer: 2,
    },
    {
        question: "Q10. Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: 2,
    },
];

// Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");

// State
let currentQuestion = 0;
let score = 0;

// Load question
function loadQuestion() {
    nextBtn.disabled = true;
    optionsEl.innerHTML = "";

    const q = questions[currentQuestion];
    questionEl.textContent = q.question;

    q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.style.display = "block";
    btn.style.margin = "8px 0";
    btn.onclick = () => selectAnswer(index);
    optionsEl.appendChild(btn);
});
}

// Answer select
function selectAnswer(selectedIndex) {
    const correct = questions[currentQuestion].answer;

    if (selectedIndex === correct) {
    score++;
}


nextBtn.disabled = false;

const buttons = optionsEl.querySelectorAll("button");
buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.style.background = "#4caf50";
    if (i === selectedIndex && i !== correct)
    btn.style.background = "#f44336";
});
}

// Next button
nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
    loadQuestion();
} else {
    showResult();
}
});

// Show result
function showResult() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizBox.style.display = "block";
    resultBox.style.display = "none";
    loadQuestion();
}
// Start quiz
loadQuestion();