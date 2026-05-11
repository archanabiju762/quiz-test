const questionBank = [
    {
        question: "What is HTML?",
        options: [
            "Programming Language",
            "Markup Language",
            "Database",
            "Operating System"
        ],
        answer: 1
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Color Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style System"
        ],
        answer: 1
    },
    {
        question: "What is JavaScript used for?",
        options: [
            "Styling",
            "Structure",
            "Logic",
            "Database"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag is used for headings?",
        options: [
            "p",
            "h1",
            "span",
            "div"
        ],
        answer: 1
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Method",
            "Design Object Model",
            "Document Order Model"
        ],
        answer: 0
    },
    {
        question: "Which function prints output in console?",
        options: [
            "print()",
            "log()",
            "console.log()",
            "write()"
        ],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "var",
            "int",
            "string",
            "define"
        ],
        answer: 0
    },
    {
        question: "Which HTML tag is used for links?",
        options: [
            "link",
            "a",
            "href",
            "url"
        ],
        answer: 1
    },
    {
        question: "Which CSS property creates flex layout?",
        options: [
            "display: block",
            "display: flex",
            "display: inline",
            "display: grid"
        ],
        answer: 1
    },
    {
        question: "Which unit is responsive?",
        options: [
            "px",
            "%",
            "cm",
            "mm"
        ],
        answer: 1
    },
    {
        question: "Which company developed JavaScript?",
        options: [
            "Microsoft",
            "Google",
            "Netscape",
            "Apple"
        ],
        answer: 2
    },
{
    question: "Which method converts JSON data into JavaScript object?",
    options: [
        "JSON.parse()",
        "JSON.stringify()",
        "JSON.convert()",
        "JSON.object()"
    ],
    answer: 0
},
    {
        question: "Which method is used to select an element by ID?",
        options: [
            "querySelectorAll()",
            "getElementById()",
            "getElementsByClass()",
            "selectById()"
        ],
        answer: 1
    },
    {
        question: "Which HTML attribute specifies an image source?",
        options: [
            "href",
            "src",
            "alt",
            "link"
        ],
        answer: 1
    },
    {
        question: "What is the correct extension for JavaScript files?",
        options: [
            ".java",
            ".script",
            ".js",
            ".jsx"
        ],
        answer: 2
    },
    {
        question: "Which CSS property changes text color?",
        options: [
            "font-color",
            "background",
            "color",
            "text-style"
        ],
        answer: 2
    },
    {
        question: "Which operator is used for strict equality in JavaScript?",
        options: [
            "=",
            "==",
            "===",
            "!="
        ],
        answer: 2
    },
    {
        question: "Which HTML tag creates a paragraph?",
        options: [
            "para",
            "text",
            "p",
            "paragraph"
        ],
        answer: 2
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: [
            "onchange",
            "onclick",
            "onhover",
            "onmouse"
        ],
        answer: 1
    },
    {
        question: "Which CSS property adds space inside an element?",
        options: [
            "margin",
            "spacing",
            "padding",
            "border"
        ],
        answer: 2
    }
];

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

let questions = shuffle([...questionBank]);

let currentQuestion = 0;

let userAnswers =
    new Array(questions.length).fill(null);

let timeleft = 300;

let timerInterval;




function saveQuizState() {

    const quizData = {

        questions: questions,

        currentQuestion: currentQuestion,

        userAnswers: userAnswers,

        timeleft: timeleft
    };

    localStorage.setItem(
        "quizState",
        JSON.stringify(quizData)
    );
}



function loadQuizState() {

    const savedData =
        localStorage.getItem("quizState");

    if (!savedData) return;

    const parsedData =
        JSON.parse(savedData);

    questions =
        parsedData.questions;

    currentQuestion =
        parsedData.currentQuestion;

    userAnswers =
        parsedData.userAnswers;

    timeleft =
        parsedData.timeleft;
}



function clearQuizState() {

    localStorage.removeItem("quizState");
}




function loadQuestion() {

    const q = questions[currentQuestion];

    const submitBtn =
        document.getElementById("submit");

    const nextBtn =
        document.getElementById("next");

    document.getElementById("question").textContent =
        `${currentQuestion + 1}. ${q.question}`;

    const optionsDiv =
        document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {

        const optionId =
            `option-${index}`;

        const label =
            document.createElement("label");

        label.setAttribute("for", optionId);

        label.setAttribute("tabindex", "0");

        label.innerHTML = `
            <input
                type="radio"
                id="${optionId}"
                name="answer"
                value="${index}"
                ${
                    userAnswers[currentQuestion] === index
                        ? "checked"
                        : ""
                }
            >

            <span>${option}</span>
        `;

        label.addEventListener("keydown", (e) => {

            if (
                e.key === "Enter" ||
                e.key === " "
            ) {

                e.preventDefault();

                const radio =
                    label.querySelector("input");

                radio.checked = true;

                userAnswers[currentQuestion] =
                    Number(radio.value);

                saveQuizState();

                document.getElementById(
                    "validation-msg"
                ).textContent = "";
            }
        });

        optionsDiv.appendChild(label);
    });

    const checkedOption =
        document.querySelector(
            'input[name="answer"]:checked'
        );

    if (checkedOption) {

        checkedOption.focus();
    }

    updateProgressBar();

    if (currentQuestion === questions.length - 1) {

        submitBtn.style.display = "block";

        nextBtn.style.display = "none";

    } else {

        submitBtn.style.display = "none";

        nextBtn.style.display = "block";
    }
}



function startTimer() {

    clearInterval(timerInterval);

    const timerDisplay =
        document.getElementById("timer");

    const circle =
        document.querySelector(".ring-progress");

    const radius = 52;

    const circumference =
        2 * Math.PI * radius;

    circle.style.strokeDasharray =
        circumference;

    timerInterval = setInterval(() => {

        timeleft--;

        saveQuizState();

        let min =
            Math.floor(timeleft / 60);

        let sec =
            timeleft % 60;

        timerDisplay.textContent =
            `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

        const progress =
            timeleft / 300;

        circle.style.strokeDashoffset =
            circumference * (1 - progress);

        if (timeleft <= 0) {

            clearInterval(timerInterval);

            submitQuiz(true);
        }

    }, 1000);
}




function updateProgressBar() {

    const progress =
        (currentQuestion / (questions.length - 1)) * 100;

    document.getElementById("topProgress").style.width =
        `${progress}%`;
}




function submitQuiz(isTimeout = false) {

    const quizContainer =
        document.getElementById("quiz-container");

    if (
        !isTimeout &&
        userAnswers[currentQuestion] === null
    ) {

        document.getElementById("validation-msg")
            .textContent =
            "Please select an answer before submitting.";

        return;
    }

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((q, i) => {

        if (userAnswers[i] === q.answer) {

            score++;
        }
    });

    quizContainer.style.display = "none";

    const resultPage =
        document.getElementById("result");

    resultPage.classList.remove("hidden");

    resultPage.classList.add("show");

    document.getElementById("score").textContent =
        `Your Score: ${score}/${questions.length}`;

    document.getElementById("status").textContent =
        score >= questions.length / 2
            ? "Status: PASS"
            : "Status: FAIL";

    clearQuizState();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}




function showReview() {

    const reviewList =
        document.getElementById("review-list");

    reviewList.innerHTML = "";

    questions.forEach((q, index) => {

        const userAnswerIndex =
            userAnswers[index];

        const correctAnswerIndex =
            q.answer;

        const isCorrect =
            userAnswerIndex === correctAnswerIndex;

        const reviewItem =
            document.createElement("div");

        reviewItem.className =
            `review-item ${isCorrect ? "correct" : ""}`;

        reviewItem.innerHTML = `

            <div class="review-question">
                ${index + 1}. ${q.question}
            </div>

            <div class="review-answer">
                Your Answer:
                <span class="${
                    isCorrect
                        ? "correct-text"
                        : "wrong-text"
                }">

                    ${
                        userAnswerIndex !== null
                            ? q.options[userAnswerIndex]
                            : "Not Answered"
                    }

                </span>
            </div>

            <div class="review-answer">
                Correct Answer:
                <span class="correct-text">
                    ${q.options[correctAnswerIndex]}
                </span>
            </div>
        `;

        reviewList.appendChild(reviewItem);
    });

    document.getElementById("result")
        .classList.remove("show");

    document.getElementById("review-page")
        .classList.remove("hidden");
}




document.addEventListener("DOMContentLoaded", () => {

loadQuizState();

if (!localStorage.getItem("quizState")) {

    questions = shuffle([...questionBank]);
}

loadQuestion();

startTimer();



    document.getElementById("options")
        .addEventListener("change", (e) => {

            userAnswers[currentQuestion] =
                Number(e.target.value);

            document.getElementById("validation-msg")
                .textContent = "";

            saveQuizState();
        });




    document.getElementById("next").onclick = () => {

        const validation =
            document.getElementById("validation-msg");

        if (userAnswers[currentQuestion] === null) {

            validation.textContent =
                "Please select an answer before continuing.";

            return;
        }

        validation.textContent = "";

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            loadQuestion();

            saveQuizState();
        }
    };
document.addEventListener("keydown", (e) => {

    const validation =
        document.getElementById("validation-msg");

    const options =
        document.querySelectorAll(
            'input[name="answer"]'
        );

    const selectedIndex =
        [...options].findIndex(
            option => option.checked
        );

    if (e.key === "ArrowRight") {

        if (userAnswers[currentQuestion] === null) {

            validation.textContent =
                "Please select an answer before continuing.";

            return;
        }

        validation.textContent = "";

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            loadQuestion();

            saveQuizState();
        }
    }

    if (e.key === "ArrowLeft") {

        validation.textContent = "";

        if (currentQuestion > 0) {

            currentQuestion--;

            loadQuestion();

            saveQuizState();
        }
    }

    if (e.key === "ArrowDown") {

        e.preventDefault();

        let nextIndex =
            selectedIndex + 1;

        if (nextIndex >= options.length) {

            nextIndex = 0;
        }

        options[nextIndex].checked = true;

        userAnswers[currentQuestion] =
            Number(options[nextIndex].value);

        options[nextIndex].focus();

        saveQuizState();
    }

    if (e.key === "ArrowUp") {

        e.preventDefault();

        let prevIndex =
            selectedIndex - 1;

        if (prevIndex < 0) {

            prevIndex = options.length - 1;
        }

        options[prevIndex].checked = true;

        userAnswers[currentQuestion] =
            Number(options[prevIndex].value);

        options[prevIndex].focus();

        saveQuizState();
    }
});
    document.getElementById("prev").onclick = () => {

        if (currentQuestion > 0) {

            currentQuestion--;

            loadQuestion();

            saveQuizState();
        }
    };




    document.getElementById("submit").onclick =
        submitQuiz;




    document.getElementById("view-review").onclick =
        showReview;




    document.getElementById("back-result").onclick = () => {

        document.getElementById("review-page")
            .classList.add("hidden");

        document.getElementById("result")
            .classList.add("show");
    };




    document.getElementById("reset-result").onclick = () => {

        currentQuestion = 0;

        userAnswers =
            new Array(questions.length).fill(null);

        timeleft = 300;

        clearInterval(timerInterval);

        clearQuizState();

        questions =
            shuffle([...questionBank]);

        document.getElementById("result")
            .classList.remove("show");

        document.getElementById("result")
            .classList.add("hidden");

        document.getElementById("review-page")
            .classList.add("hidden");

        const quizContainer =
            document.getElementById("quiz-container");

        quizContainer.style.display = "block";

        quizContainer.style.opacity = "1";

        quizContainer.style.transform =
            "translateY(0)";

        document.getElementById("validation-msg")
            .textContent = "";

        loadQuestion();

        updateProgressBar();

        startTimer();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
});