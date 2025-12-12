// scripts/app.js

const CONTAINER = document.getElementById("lesson-container");
const POINTS_COUNTER = document.getElementById("points-counter");
const PROGRESS_TEXT = document.getElementById("progress-text");
const PROGRESS_BAR_FILL = document.getElementById("progress-bar-fill");

const QUIZ_MODAL = document.getElementById("quiz-modal");
const QUIZ_QUESTION = document.getElementById("quiz-question");
const QUIZ_OPTIONS = document.getElementById("quiz-options");

let currentLesson = null;

let currentUser = {
    username: "Learner123",
    totalPoints: 0,
    completedLessons: []
};

function loadDashboard() {
    POINTS_COUNTER.textContent = currentUser.totalPoints;
    updateProgress();
    renderLessons();
}

function updateProgress() {
    const completed = currentUser.completedLessons.length;
    const percent = (completed / LEARNING_PATH.length) * 100;

    PROGRESS_BAR_FILL.style.width = percent + "%";
    PROGRESS_TEXT.textContent = Math.round(percent) + "% Completed";
}

function renderLessons() {
    CONTAINER.innerHTML = "";

    LEARNING_PATH.forEach((lesson, i) => {
        const locked = i > 0 && !currentUser.completedLessons.includes(LEARNING_PATH[i - 1].id);
        const completed = currentUser.completedLessons.includes(lesson.id);

        const card = document.createElement("div");
        card.className = "lesson-card";

        card.innerHTML = `
            <h3>${lesson.title}</h3>
            <p>${lesson.content}</p>

            ${
                locked
                    ? `<button disabled>🔒 Locked</button>`
                    : completed
                        ? `<button disabled>✅ Completed</button>`
                        : `<button onclick="startQuiz('${lesson.id}')">Take Quiz</button>`
            }
        `;

        CONTAINER.appendChild(card);
    });
}

function startQuiz(id) {
    currentLesson = LEARNING_PATH.find(x => x.id === id);

    QUIZ_MODAL.classList.remove("hidden");
    QUIZ_QUESTION.textContent = currentLesson.quiz.question;

    QUIZ_OPTIONS.innerHTML = "";
    currentLesson.quiz.choices.forEach((choice, index) => {
        const btn = document.createElement("div");
        btn.className = "quiz-option";
        btn.textContent = choice;
        btn.onclick = () => checkAnswer(index);
        QUIZ_OPTIONS.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const correct = currentLesson.quiz.correctIndex;

    if (selectedIndex === correct) {
        alert(`🎉 Correct! You earned ${currentLesson.rewardPoints} points.`);
        currentUser.totalPoints += currentLesson.rewardPoints;
        currentUser.completedLessons.push(currentLesson.id);
    } else {
        alert("❌ Incorrect! Try again.");
    }

    closeQuiz();
    loadDashboard();
}

function closeQuiz() {
    QUIZ_MODAL.classList.add("hidden");
}

window.onload = loadDashboard;
