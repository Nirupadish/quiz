// ===============================
// Question Bank
// ===============================
const questionBank = [

    // ================= MODULE I =================
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["int", "var", "define", "declare"],
        answer: "var"
    },
    {
        question: "Which statement is used for multiple condition checks?",
        options: ["if", "switch", "loop", "for"],
        answer: "switch"
    },

    // ================= MODULE II =================
    {
        question: "Which method removes the last element from an array?",
        options: ["push()", "pop()", "shift()", "splice()"],
        answer: "pop()"
    },
    {
        question: "Which loop is best for iterating arrays?",
        options: ["forEach()", "if", "switch", "break"],
        answer: "forEach()"
    },

    // ================= MODULE III =================
    {
        question: "Which symbol is used for arrow functions?",
        options: ["=>", "::", "->", "==>"],
        answer: "=>"
    },
    {
        question: "What does the spread operator look like?",
        options: ["...", "***", ":::", "///"],
        answer: "..."
    },

    // ================= MODULE IV =================
    {
        question: "Fetch API returns which object?",
        options: ["Promise", "Array", "String", "Number"],
        answer: "Promise"
    },
    {
        question: "Which object contains event details?",
        options: ["event", "window", "fetch", "document"],
        answer: "event"
    },

    // ================= MODULE V =================
    {
        question: "What does preventDefault() do?",
        options: [
            "Stops page refresh",
            "Stops JavaScript",
            "Deletes form",
            "Reloads page"
        ],
        answer: "Stops page refresh"
    },
    {
        question: "Which event occurs when form is submitted?",
        options: ["click", "submit", "load", "hover"],
        answer: "submit"
    },

    // ================= MODULE VI =================
    {
        question: "Primitive data types are?",
        options: ["Mutable", "Immutable", "Objects", "Arrays"],
        answer: "Immutable"
    },
    {
        question: "Which keyword refers to current object?",
        options: ["self", "this", "current", "object"],
        answer: "this"
    },

    // ================= MODULE VII =================
    {
        question: "JavaScript is?",
        options: ["Multi-threaded", "Single-threaded", "Parallel", "Compiled only"],
        answer: "Single-threaded"
    },
    {
        question: "Where are asynchronous callbacks placed?",
        options: ["Stack", "Heap", "Queue", "Memory"],
        answer: "Queue"
    },

    // ================= MODULE VIII =================
    {
        question: "A Promise has how many states?",
        options: ["1", "2", "3", "4"],
        answer: "3"
    },
    {
        question: "Async/Await works with?",
        options: ["Loops", "Promises", "Arrays", "Objects"],
        answer: "Promises"
    },

    // ================= MODULE IX =================
    {
        question: "Which method creates a new array?",
        options: ["map()", "push()", "pop()", "splice()"],
        answer: "map()"
    },
    {
        question: "Which concept moves variable declarations to top?",
        options: ["Closure", "Hoisting", "Callback", "Scope"],
        answer: "Hoisting"
    },

    // ================= MODULE X =================
    {
        question: "Node.js runs on which engine?",
        options: ["V8", "Java VM", "Chakra", "SpiderMonkey"],
        answer: "V8"
    },
    {
        question: "Which command installs node packages?",
        options: ["node install", "npm install", "node add", "npm start"],
        answer: "npm install"
    }
];

// ===============================
// Random 5 Questions
// ===============================
let questions = questionBank.sort(() => 0.5 - Math.random()).slice(0, 5);

let currentIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;
let answered = false; // prevents multiple clicks

// ===============================
// DOM Elements
// ===============================
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const timerEl = document.getElementById("timer");

// ===============================
// Load Question
// ===============================
function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    answered = false;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    startTimer();

    const currentQ = questions[currentIndex];
    questionEl.textContent = currentQ.question;
    optionsEl.innerHTML = "";

    currentQ.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", () => {
            if (answered) return;

            answered = true;
            clearInterval(timer);

            if (option === currentQ.answer) {
                button.classList.add("correct");
                score++;
            } else {
                button.classList.add("wrong");
            }
        });

        optionsEl.appendChild(button);
    });
}

// ===============================
// Timer Function
// ===============================
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

// ===============================
// Next Button Click
// ===============================
nextBtn.addEventListener("click", () => {
    nextQuestion();
});

// ===============================
// Go To Next Question
// ===============================
function nextQuestion() {
    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// ===============================
// Show Result
// ===============================
function showResult() {
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    timerEl.style.display = "none";
    nextBtn.style.display = "none";
    resultEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

// ===============================
// Start Quiz
// ===============================
loadQuestion();