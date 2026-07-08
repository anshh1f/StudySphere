// ==========================
// StudySphere Mood Tracker
// ==========================

// Get Elements
const emojis = document.querySelectorAll(".emoji");
const saveBtn = document.getElementById("saveBtn");
const selectedMood = document.getElementById("selectedMood");
const historyList = document.getElementById("historyList");

// Variables
let currentMood = "";
let currentEmoji = "";

// Load History
let moodHistory = JSON.parse(localStorage.getItem("moodHistory")) || [];

// XP
let xp = Number(localStorage.getItem("xp")) || 0;

// ==========================
// Emoji Selection
// ==========================

emojis.forEach((emoji) => {

    emoji.addEventListener("click", () => {

        // Remove previous selection
        emojis.forEach(btn => btn.classList.remove("active"));

        // Highlight selected emoji
        emoji.classList.add("active");

        currentMood = emoji.dataset.mood;

        currentEmoji = emoji.innerHTML;

        selectedMood.innerHTML = `${currentEmoji} ${currentMood}`;

    });

});

// ==========================
// Save Mood
// ==========================

saveBtn.addEventListener("click", () => {

    if(currentMood === ""){

        alert("Please select a mood.");

        return;

    }

    const today = new Date().toLocaleDateString();

    // Check if today's mood already exists
    const alreadySaved = moodHistory.find(item => item.date === today);

    if(alreadySaved){

        alert("Today's mood is already saved!");

        return;

    }

    moodHistory.push({

        date: today,

        mood: currentMood,

        emoji: currentEmoji

    });

    localStorage.setItem("moodHistory", JSON.stringify(moodHistory));

    // Add XP
    xp += 5;

    localStorage.setItem("xp", xp);

    alert("Mood Saved! +5 XP 🎉");

    displayHistory();

});

// ==========================
// Display Mood History
// ==========================

function displayHistory(){

    historyList.innerHTML = "";

    moodHistory.reverse().forEach(item => {

        const li = document.createElement("li");

        li.innerHTML = `

            <span>${item.date}</span>

            <strong>${item.emoji} ${item.mood}</strong>

        `;

        historyList.appendChild(li);

    });

}

// ==========================
// Load Previous Mood
// ==========================

function loadTodayMood(){

    const today = new Date().toLocaleDateString();

    const todayMood = moodHistory.find(item => item.date === today);

    if(todayMood){

        selectedMood.innerHTML =
        `${todayMood.emoji} ${todayMood.mood}`;

    }

}

// ==========================
// Initial Load
// ==========================

displayHistory();

loadTodayMood();
function goBack(){

    window.history.back();

}

console.log("Mood Tracker Loaded Successfully 😊");