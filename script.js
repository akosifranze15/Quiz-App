let quizData = [];
let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreBox = document.getElementById("score-box");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const restartBtn = document.getElementById("restart-btn");
const quizBox = document.getElementById("quiz-box");

// Helper functions
function decodeHTML(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

function shuffleArray(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// Fetch quiz questions
async function fetchQuiz() {
    const url = "https://opentdb.com/api.php?amount=5&type=multiple";
    try {
        const res = await fetch(url);
        const data = await res.json();
        quizData = data.results.map(q => {
            const options = [...q.incorrect_answers, q.correct_answer];
            return {
                question: decodeHTML(q.question),
                options: shuffleArray(options.map(opt => decodeHTML(opt))),
                answer: decodeHTML(q.correct_answer)
            };
        });
        loadQuestion();
    } catch (err) {
        questionEl.textContent = "Failed to load quiz.";
        console.error(err);
    }
}

// Load current question
function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(opt);
        optionsEl.appendChild(btn);
    });

    nextBtn.classList.add("hidden");
}

// Handle answer selection
function selectAnswer(selected) {
    const correct = quizData[currentQuestion].answer;
    if (selected === correct) score++;

    // Highlight selection (optional)
    Array.from(optionsEl.children).forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correct) btn.style.background = "lightgreen";
        else if (btn.textContent === selected) btn.style.background = "salmon";
    });

    nextBtn.classList.remove("hidden");
}

// Next question
nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
};

// Show final score
function showScore() {
    quizBox.classList.add("hidden");
    scoreBox.classList.remove("hidden");
    scoreEl.textContent = score;
    totalEl.textContent = quizData.length;
}

// Restart quiz
restartBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    scoreBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    fetchQuiz();
};

// Initial fetch
fetchQuiz();
