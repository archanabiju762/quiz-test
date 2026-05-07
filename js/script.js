
const questionBank = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "Operating System"],
        answer: 1
    },
    {
        question: "What does CSS stand for?",
        options: ["Color Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
        answer: 1
    },
    {
        question: "What is JavaScript used for?",
        options: ["Styling", "Structure", "Logic", "Database"],
        answer: 2
    },
    {
        question: "Which HTML element is used to display a heading?",
        options: ["p", "h1", "span", "div"],
        answer: 1
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Method", "Design Object Model", "Document Order Model"],
        answer: 0
    },
    {
        question: "Which function prints output in console?",
        options: ["print()", "log()", "console.log()", "write()"],
        answer: 2
    },
    {
        question: "Which keyword is used to declare variable in JS?",
        options: ["var", "int", "string", "define"],
        answer: 0
    },
    {
        question: "Which HTML tag is used for links?",
        options: ["link tag", "anchor tag", "href attribute", "url"],
        answer: 1
    },
    {
        question: "Which property is used to make flex layout?",
        options: ["display: block", "display: flex", "display: inline", "display: grid"],
        answer: 1
    },
    {
        question: "Which unit is responsive?",
        options: ["px", "%", "cm", "mm"],
        answer: 1
    },
    {
        question: "Which is used for full screen height?",
        options: ["100px", "100%", "100vh", "auto"],
        answer: 2
    },
    {
        question: "Which tag is used for images?",
        options: ["img tag", "image tag", "pic tag", "src attribute"],
        answer: 0
    },
    {
        question: "Which attribute is used for image path?",
        options: ["href", "src", "link", "path"],
        answer: 1
    },
    {
        question: "Which event is used for button click?",
        options: ["onhover", "onchange", "onclick", "onload"],
        answer: 2
    },
    {
        question: "Which method is used to select element by ID?",
        options: ["querySelector()", "getElementById()", "getElements()", "select()"],
        answer: 1
    },
    {
        question: "Which CSS property adds space inside element?",
        options: ["margin", "padding", "border", "gap"],
        answer: 1
    },
    {
        question: "Which CSS property centers text?",
        options: ["align-items", "justify-content", "text-align", "display"],
        answer: 2
    },
    {
        question: "Which tag is used for table?",
        options: ["table", "tab", "tbl", "grid"],
        answer: 0
    },
    {
        question: "Which property is used for color?",
        options: ["font-color", "color", "text-color", "bgcolor"],
        answer: 1
    },
    {
        question: "Which JS method adds element at end?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    }
];
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

let questions = shuffle([...questionBank]);
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeleft = 300;
let timerInterval;

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        `${currentQuestion + 1}. ${q.question}`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const label = document.createElement("label");

        label.innerHTML = `
            <input type="radio" name="answer" value="${index}">
            <span>${option}</span>
        `;

        optionsDiv.appendChild(label);
    });
}

function startTimer() {
    const timerDisplay = document.getElementById("timer");
    const circle = document.querySelector(".ring-progress");

    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    timerInterval = setInterval(() => {
        timeleft--;

        let min = Math.floor(timeleft / 60);
        let sec = timeleft % 60;

        timerDisplay.textContent =
            `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

        const progress = timeleft / 300;
        circle.style.strokeDashoffset = circumference * (1 - progress);

        if (timeleft <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

function submitQuiz() {
    let score = 0;

    questions.forEach((q, i) => {
        if (userAnswers[i] === q.answer) score++;
    });

    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("score").textContent =
        `Score: ${score}/${questions.length}`;

    document.getElementById("status").textContent =
        score >= questions.length / 2 ? "PASS" : "FAIL";
}

document.addEventListener("DOMContentLoaded", () => {

    loadQuestion();
    startTimer();

    document.getElementById("options").addEventListener("change", (e) => {
        userAnswers[currentQuestion] = Number(e.target.value);
    });

    document.getElementById("next").onclick = () => {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        }
    };

    document.getElementById("prev").onclick = () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            loadQuestion();
        }
    };

    document.getElementById("submit").onclick = submitQuiz;

    document.getElementById("reset").onclick = () => {
        location.reload();
    };
});
const toggle = document.getElementById("toggleQuestions");
const list = document.getElementById("questionList");
const arrow = document.querySelector(".arrow");

toggle.addEventListener("click", () => {
    list.classList.toggle("collapsed");

    arrow.style.transform = 
        list.classList.contains("collapsed")
            ? "rotate(180deg)"
            : "rotate(0deg)";
});