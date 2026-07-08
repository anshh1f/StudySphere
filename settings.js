// ==========================================
// StudySphere Settings
// ==========================================

// Elements
const usernameInput = document.getElementById("username");
const saveProfileBtn = document.getElementById("saveProfile");

const themeBtn = document.getElementById("themeBtn");

const notification = document.getElementById("notification");

const resetBtn = document.getElementById("resetBtn");

// ===============================
// Load Saved Settings
// ===============================

window.onload = function(){

    // Username
    const username = localStorage.getItem("username");

    if(username){

        usernameInput.value = username;

    }

    // Theme
    const theme = localStorage.getItem("theme");

    if(theme === "dark"){

        document.body.classList.add("dark");

        themeBtn.innerHTML = "☀️ Light Mode";

    }

    // Notifications
    const notify = localStorage.getItem("notification");

    if(notify === "true"){

        notification.checked = true;

    }

}

// ===============================
// Save Username
// ===============================

saveProfileBtn.addEventListener("click",function(){

    const username = usernameInput.value.trim();

    if(username === ""){

        alert("Please enter your name.");

        return;

    }

    localStorage.setItem("username",username);

    alert("Profile Saved Successfully!");

});

// ===============================
// Dark Mode
// ===============================

themeBtn.addEventListener("click",function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML="☀️ Light Mode";

    }else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});

// ===============================
// Notifications
// ===============================

notification.addEventListener("change",function(){

    localStorage.setItem("notification",notification.checked);

});

// ===============================
// Reset All Data
// ===============================

resetBtn.addEventListener("click",function(){

    const confirmReset = confirm("Are you sure you want to delete all StudySphere data?");

    if(confirmReset){

        localStorage.clear();

        alert("All data has been deleted.");

        location.reload();

    }

});

function goBack(){

    window.history.back();

}

console.log("StudySphere Settings Loaded Successfully");