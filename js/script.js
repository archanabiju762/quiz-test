const CONFIG = {
    QUIZ_TIME: 900, 
    QUESTION_COUNT: 20,
    CATEGORY: 18,
    DIFFICULTY: "easy",
    TYPE: "multiple",
    PASS_PERCENTAGE: 50,
    STORAGE_KEY: "quizState"
};

let questions = [];
let currentQuestion = 0;
userAnswers =
    new Array(questions.length).fill(null);
let timeleft = CONFIG.QUIZ_TIME;
let timerInterval;

function secureRandomInt(max) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
}

function shuffle(arr) {
    const result = [...arr];

    for (let i = result.length - 1; i > 0; i--) {
        const j = secureRandomInt(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function saveQuizState() {
    const quizData = {
        questions,
        currentQuestion,
        userAnswers,
        timeleft
    };

    localStorage.setItem(
        CONFIG.STORAGE_KEY,
        JSON.stringify(quizData)
    );
}

function loadQuizState() {
    const savedData = localStorage.getItem(CONFIG.STORAGE_KEY);

    if (!savedData) return false;

    const parsedData = JSON.parse(savedData);

    questions = parsedData.questions;
    currentQuestion = parsedData.currentQuestion;
    userAnswers = parsedData.userAnswers;
    timeleft = parsedData.timeleft;

    return true;
}

function clearQuizState() {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
}

function loadQuestion() {
    const q = questions[currentQuestion];
    
    const submitBtn = document.getElementById("submit");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");
    document.getElementById("question").textContent =
        `${currentQuestion + 1}. ${q.question}`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {

        const optionId = `option-${index}`;

        const label = document.createElement("label");

        label.setAttribute("for", optionId);
        label.setAttribute("tabindex", "0");

        label.innerHTML = `
            <input
                type="radio"
                id="${optionId}"
                name="answer"
                value="${index}"
                ${userAnswers[currentQuestion] === index ? "checked" : ""}
            >
            <span>${option}</span>
        `;

        label.addEventListener("keydown", (e) => {

            if (e.key === "Enter" || e.key === " ") {

                e.preventDefault();

                const radio = label.querySelector("input");

                radio.checked = true;

                userAnswers[currentQuestion] = Number(radio.value);

                saveQuizState();

                document.getElementById(
                    "validation-msg"
                ).textContent = "";
            }
        });

        optionsDiv.appendChild(label);
    });

    const checkedOption =
        document.querySelector('input[name="answer"]:checked');

    if (checkedOption) {
        checkedOption.focus();
    }
if (currentQuestion === 0) {
    prevBtn.style.display = "none";
} else {
    prevBtn.style.display = "block";
}
    updateProgressBar();

if (currentQuestion === 0) {
    nextBtn.style.display = "block";
    submitBtn.style.display = "none";
}
else if (currentQuestion === questions.length - 1) {
    submitBtn.style.display = "block";
    nextBtn.style.display = "none";
}
else {
    submitBtn.style.display = "none";
    nextBtn.style.display = "block";
}
}

function startTimer() {
    clearInterval(timerInterval);

    const timerDisplay = document.getElementById("timer");
    const circle = document.querySelector(".ring-progress");

    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    timerInterval = setInterval(() => {
        timeleft--;

        saveQuizState();

        const min = Math.floor(timeleft / 60);
        const sec = timeleft % 60;

        timerDisplay.textContent =
            `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

        const progress = timeleft / CONFIG.QUIZ_TIME;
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
  console.log(userAnswers);
    const quizContainer =
        document.getElementById("quiz-container");

    if (!isTimeout) {

        const unansweredQuestions = [];

        questions.forEach((_, index) => {

            if (
                userAnswers[index] === null ||
                userAnswers[index] === undefined
            ) {
                unansweredQuestions.push(index + 1);
            }
        });

        if (unansweredQuestions.length > 0) {

            alert(
                `Please answer all questions before submitting.\n\n` +
                `Unanswered Questions: ${unansweredQuestions.join(", ")}`
            );

            return;
        }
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

    const passMark =
        (questions.length * CONFIG.PASS_PERCENTAGE) / 100;

    document.getElementById("status").textContent =
        score >= passMark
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

        const userAnswerIndex = userAnswers[index];

        const correctAnswerIndex = q.answer;

        const isCorrect =
            userAnswerIndex === correctAnswerIndex;

        const reviewItem = document.createElement("div");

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


function decodeHTML(text) {

    const txt = document.createElement("textarea");

    txt.innerHTML = text;

    return txt.value;
}
async function fetchQuestions() {

    try {

        const hasSavedData = loadQuizState();

        if (hasSavedData) {
            loadQuestion();
            startTimer();
            return;
        }

        const previewURL =
            "https://opentdb.com/api.php?amount=40&category=18&difficulty=easy&type=multiple";

        console.log("Preview API:", previewURL);


        const apiURL =
            `https://opentdb.com/api.php?` +
            `amount=${CONFIG.QUESTION_COUNT}` +
            `&category=${CONFIG.CATEGORY}` +
            `&difficulty=${CONFIG.DIFFICULTY}` +
            `&type=${CONFIG.TYPE}`;

        const response = await fetch(apiURL);

        const data = await response.json();

        console.log(data);

        questions = data.results.map(q => {

            const options = shuffle([
                ...q.incorrect_answers,
                q.correct_answer
            ]);

            const decodedOptions =
                options.map(option => decodeHTML(option));

            const decodedCorrect =
                decodeHTML(q.correct_answer);

            return {

                question: decodeHTML(q.question),

                options: decodedOptions,

                answer:
                    decodedOptions.indexOf(decodedCorrect)
            };
        });

        userAnswers =
            new Array(questions.length).fill(null);

        loadQuestion();

        startTimer();

    } catch (error) {
    console.log("Error fetching questions:", error);

    const questionBox = document.getElementById("question");
    const optionsBox = document.getElementById("options");

    if (questionBox) {
        questionBox.textContent =
            "⚠️ Failed to load quiz questions. Please refresh.";
    }

    if (optionsBox) {
        optionsBox.innerHTML = "";
    }

    const validation = document.getElementById("validation-msg");
    if (validation) {
        validation.textContent =
            "Unable to fetch questions from server.";
    }
}
}

document.addEventListener("DOMContentLoaded", () => {

    fetchQuestions();

    document.getElementById("options")
        .addEventListener("change", (e) => {

            userAnswers[currentQuestion] =
                Number(e.target.value);

            document.getElementById(
                "validation-msg"
            ).textContent = "";

            saveQuizState();
        });

        document.getElementById("view-review")
    .setAttribute("tabindex", "0");

document.getElementById("reset-result")
    .setAttribute("tabindex", "0");
    document.getElementById("view-review")
    .addEventListener("keydown", (e) => {

        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            showReview();
        }
    });

document.getElementById("reset-result")
    .addEventListener("keydown", (e) => {

        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            document.getElementById("reset-result").click();
        }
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

    document.getElementById("prev").onclick = () => {

        if (currentQuestion > 0) {

            currentQuestion--;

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

            let nextIndex = selectedIndex + 1;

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

            let prevIndex = selectedIndex - 1;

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

    document.getElementById("submit")
    .addEventListener("click", (e) => {

        e.preventDefault();

        submitQuiz();
    });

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

        userAnswers = [];

        timeleft = CONFIG.QUIZ_TIME;

        clearInterval(timerInterval);

        clearQuizState();

        document.getElementById("result")
            .classList.remove("show");

        document.getElementById("result")
            .classList.add("hidden");

        document.getElementById("review-page")
            .classList.add("hidden");

        const quizContainer =
            document.getElementById("quiz-container");

        quizContainer.style.display = "block";

        document.getElementById(
            "validation-msg"
        ).textContent = "";

        fetchQuestions();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
});