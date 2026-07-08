// ===============================
// StudySphere Pomodoro Timer
// ===============================
alert("JavaScript Loaded!");
// Timer Settings
const FOCUS_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60;  // 5 minutes

function goBack(){

    window.history.back();

}

// Elements
const timeDisplay = document.getElementById("time");
const modeText = document.getElementById("modeText");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const sessionDisplay = document.getElementById("sessions");
const studyMinutesDisplay = document.getElementById("studyMinutes");
const xpDisplay = document.getElementById("xp");

// Variables
let timer;
let timeLeft = FOCUS_TIME;
let isRunning = false;
let isBreak = false;

// Local Storage
let sessions = Number(localStorage.getItem("sessions")) || 0;
let studyMinutes = Number(localStorage.getItem("studyMinutes")) || 0;
let xp = Number(localStorage.getItem("xp")) || 0;

// Show stored values
updateStats();
updateDisplay();

// ===============================
// Start Timer
// ===============================
startBtn.addEventListener("click", () => {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        timeLeft--;

        updateDisplay();

        if (timeLeft <= 0) {

            clearInterval(timer);

            isRunning = false;

            if (!isBreak) {

                // Focus Session Completed

                alert("🎉 Great Job! Focus session completed.");

                sessions++;

                studyMinutes += 25;

                xp += 25;

                saveStats();

                updateStats();

                isBreak = true;

                modeText.innerHTML = "Break Time ☕";

                timeLeft = BREAK_TIME;

                updateDisplay();

            } else {

                // Break Completed

                alert("⏰ Break Finished! Time to Study.");

                isBreak = false;

                modeText.innerHTML = "Focus Time 🍅";

                timeLeft = FOCUS_TIME;

                updateDisplay();

            }

        }

    }, 1000);

});

// ===============================
// Pause Timer
// ===============================
pauseBtn.addEventListener("click", () => {

    clearInterval(timer);

    isRunning = false;

});

// ===============================
// Reset Timer
// ===============================
resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    isRunning = false;

    isBreak = false;

    timeLeft = FOCUS_TIME;

    modeText.innerHTML = "Focus Time 🍅";

    updateDisplay();

});

// ===============================
// Update Timer Display
// ===============================
function updateDisplay() {

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;

    minutes = minutes < 10 ? "0" + minutes : minutes;

    seconds = seconds < 10 ? "0" + seconds : seconds;

    timeDisplay.innerHTML = `${minutes}:${seconds}`;

}

// ===============================
// Update Statistics
// ===============================
function updateStats() {

    sessionDisplay.innerHTML = sessions;

    studyMinutesDisplay.innerHTML = studyMinutes;

    xpDisplay.innerHTML = xp;

}

// ===============================
// Save Local Storage
// ===============================
function saveStats() {

    localStorage.setItem("sessions", sessions);

    localStorage.setItem("studyMinutes", studyMinutes);

    localStorage.setItem("xp", xp);

}

// ===============================
// Keyboard Shortcuts
// ===============================
document.addEventListener("keydown", function(event){

    if(event.code === "Space"){

        event.preventDefault();

        if(isRunning){

            pauseBtn.click();

        }else{

            startBtn.click();

        }

    }

    if(event.key === "r" || event.key === "R"){

        resetBtn.click();

    }

});

// ===============================
// Welcome Message
// ===============================
console.log("🍅 StudySphere Pomodoro Loaded Successfully!");