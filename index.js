const questions = [...mathQuestions, ...flagsQuestions];

const darkModeBtn = document.querySelector("#dark-mode-btn");

const homeSection = document.querySelector("#home-section");
const difficultyButtons = document.querySelectorAll(".difficulty button");

const quizSection = document.querySelector("#quiz-section");
const quizTitle = document.querySelector("#quiz-title");
const questionCounter = document.querySelector("#question-counter");
const questionText = document.querySelector("#question-text");
const questionImage = document.querySelector("#question-image");
const answerOptions = document.querySelector("#answer-options");
const feedback = document.querySelector("#feedback");
const nextBtn = document.querySelector("#next-btn");

const resultSection = document.querySelector("#result-section");
const resultScore = document.querySelector("#result-score");
const resultPercentage = document.querySelector("#result-percentage");
const resultMessage = document.querySelector("#result-message");
const highScoreText = document.querySelector("#high-score");
const answerHistoryContainer = document.querySelector("#answer-history");
const restartBtn = document.querySelector("#restart-btn");

let currentCategory = "";
let currentDifficulty = "";
let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answerHistory = [];

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

difficultyButtons.forEach((button) => {
    button.addEventListener("click", function () {
        const difficulty = button.dataset.difficulty;
        const category = button.closest(".quiz-card").dataset.category;
        currentCategory = category;
        currentDifficulty = difficulty;

        const categoryNames = {
            flags: "Flaggor",
            math: "Matte",
            mixed: "Blandat"
        };

        const difficultyNames = {
            easy: "Lätt",
            medium: "Medel",
            hard: "Svårt",
            mixed: "Alla frågetyper"
        };

        quizTitle.textContent = `${categoryNames[category]} – ${difficultyNames[difficulty]}`;

        if (category === "mixed") {
            if (difficulty === "mixed") {
                const easy = questions.filter((question) => {
                    return question.difficulty === "easy";
                });

                const medium = questions.filter((question) => {
                    return question.difficulty === "medium";
                });

                const hard = questions.filter((question) => {
                    return question.difficulty === "hard";
                });

                selectedQuestions = [
                    ...shuffleQuestions(easy).slice(0, 4),
                    ...shuffleQuestions(medium).slice(0, 4),
                    ...shuffleQuestions(hard).slice(0, 4)
                ];

            } else {
                const math = mathQuestions.filter((question) => {
                    return question.difficulty === difficulty;
                });

                const flags = flagsQuestions.filter((question) => {
                    return question.difficulty === difficulty;
                });

                selectedQuestions = [
                    ...shuffleQuestions(math).slice(0, 6),
                    ...shuffleQuestions(flags).slice(0, 6)
                ];
            }

        } else {
            selectedQuestions = questions.filter((question) => {
                return question.category === category &&
                    question.difficulty === difficulty;
            });
        }

        selectedQuestions = shuffleQuestions(selectedQuestions);

        if (selectedQuestions.length === 0) {
            return;
        }

        homeSection.classList.add("hidden");
        quizSection.classList.remove("hidden");

        currentQuestionIndex = 0;
        score = 0;
        answerHistory = [];

        showQuestion();
    });
});

function showQuestion() {
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;
    if (currentQuestion.image) {
        questionImage.src = currentQuestion.image;
        questionImage.alt = "Flagga att identifiera";
        questionImage.classList.remove("hidden");
    } else {
        questionImage.classList.add("hidden");
    }

    questionCounter.textContent = `Fråga ${currentQuestionIndex + 1} av ${selectedQuestions.length}`;

    answerOptions.innerHTML = "";
    feedback.textContent = "";
    nextBtn.disabled = true;

    if (currentQuestionIndex === selectedQuestions.length - 1) {
        nextBtn.textContent = "Se resultat";
    } else {
        nextBtn.textContent = "Nästa fråga";
    }

    if (currentQuestion.type === "multiple") {
        currentQuestion.options.forEach((option) => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.value = option;

            label.appendChild(checkbox);
            label.append(option);

            answerOptions.appendChild(label);
        });

        const submitButton = document.createElement("button");
        submitButton.textContent = "Svara";

        submitButton.addEventListener("click", function () {
            const checkedBoxes = answerOptions.querySelectorAll("input:checked");

            const selectedAnswers = [];

            checkedBoxes.forEach((checkbox) => {
                selectedAnswers.push(checkbox.value);
            });

            if (selectedAnswers.length === 0) {
                feedback.textContent = "Välj minst ett svar!";
                feedback.style.color = "red";
                return;
            }

            checkAnswer(selectedAnswers);
        });

        answerOptions.appendChild(submitButton);

    } else {
        currentQuestion.options.forEach((option) => {
            const button = document.createElement("button");
            button.textContent = option;

            button.addEventListener("click", function () {
                checkAnswer(option);
            });

            answerOptions.appendChild(button);
        });
    }
}

function checkAnswer(selectedAnswer) {
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    let isCorrect;

    if (currentQuestion.type === "multiple") {
        isCorrect =
            selectedAnswer.length === currentQuestion.correctAnswers.length &&
            selectedAnswer.every((answer) => {
                return currentQuestion.correctAnswers.includes(answer);
            });
    } else {
        isCorrect = currentQuestion.correctAnswers.includes(selectedAnswer);
    }

    if (isCorrect) {
        feedback.textContent = "Rätt svar!";
        feedback.style.color = "green";
        score++;
    } else {
        feedback.textContent = "Fel svar!";
        feedback.style.color = "red";
    }

    answerHistory.push({
        question: currentQuestion.question,
        selectedAnswer: selectedAnswer,
        correctAnswers: currentQuestion.correctAnswers,
        isCorrect: isCorrect
    });

    const inputs = answerOptions.querySelectorAll("button, input");

    inputs.forEach((input) => {
        input.disabled = true;
    });

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", function () {
    currentQuestionIndex++;

    if (currentQuestionIndex < selectedQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    const percentage = (score / selectedQuestions.length) * 100;

    resultScore.textContent = `${score} av ${selectedQuestions.length} rätt`;

    resultPercentage.textContent = `${Math.round(percentage)}%`;

    if (percentage < 50) {
        resultMessage.textContent = "Underkänt";
        resultMessage.style.color = "red";
    } else if (percentage <= 75) {
        resultMessage.textContent = "Bra";
        resultMessage.style.color = "orange";
    } else {
        resultMessage.textContent = "Riktigt bra jobbat!";
        resultMessage.style.color = "green";
    }

    showAnswerHistory();
    saveHighScore();
}

function showAnswerHistory() {
    answerHistoryContainer.innerHTML = "";

    answerHistory.forEach((answer, index) => {
        const div = document.createElement("div");
        div.classList.add("answer-card");

        if (answer.isCorrect) {
            div.classList.add("correct");
        } else {
            div.classList.add("incorrect");
        }

        const title = document.createElement("h4");
        title.textContent = `Fråga ${index + 1}: ${answer.isCorrect ? "Rätt ✓" : "Fel ✗"}`;

        const question = document.createElement("p");
        question.textContent = answer.question;

        const userAnswer = document.createElement("p");
        userAnswer.textContent = `Ditt svar: ${answer.selectedAnswer}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `Rätt svar: ${answer.correctAnswers.join(", ")}`;

        div.appendChild(title);
        div.appendChild(question);
        div.appendChild(userAnswer);
        div.appendChild(correctAnswer);

        answerHistoryContainer.appendChild(div);
    });
}

restartBtn.addEventListener("click", function () {
    resultSection.classList.add("hidden");
    homeSection.classList.remove("hidden");
});

function shuffleQuestions(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        const temp = shuffled[i];
        shuffled[i] = shuffled[randomIndex];
        shuffled[randomIndex] = temp;
    }
    /*
    En annan lösning som jag kunde ha använt är en while-loop
    let currentIndex = shuffled.length;

    while (currentIndex > 0) {
        const randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [shuffled[currentIndex], shuffled[randomIndex]] = [
            shuffled[randomIndex], shuffled[currentIndex]
        ];
    }
    */
    return shuffled;
}

function saveHighScore() {
    const key = `highScore-${currentCategory}-${currentDifficulty}`;
    let highScore = Number(localStorage.getItem(key));

    if (score > highScore) {
        localStorage.setItem(key, score);
        highScore = score;

        highScoreText.textContent = `Nytt rekord: ${highScore} av 12 rätt!`;
    } else {
        highScoreText.textContent = `High score: ${highScore} av 12 rätt`;
    }
}