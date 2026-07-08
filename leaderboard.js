// ==========================================
// StudySphere Leaderboard
// ==========================================

// Get XP from Local Storage
let userXP = Number(localStorage.getItem("xp")) || 0;

// Default Players
let players = [

    {
        name:"You",
        xp:userXP
    },

    {
        name:"Rahul",
        xp:320
    },

    {
        name:"Sana",
        xp:280
    },

    {
        name:"Aisha",
        xp:250
    },

    {
        name:"Nikhil",
        xp:220
    },

    {
        name:"Fathima",
        xp:180
    }

];

// Sort by XP
players.sort((a,b)=>b.xp-a.xp);

// Update Top 3
document.getElementById("firstName").innerHTML = players[0].name;
document.getElementById("firstXP").innerHTML = players[0].xp + " XP";

document.getElementById("secondName").innerHTML = players[1].name;
document.getElementById("secondXP").innerHTML = players[1].xp + " XP";

document.getElementById("thirdName").innerHTML = players[2].name;
document.getElementById("thirdXP").innerHTML = players[2].xp + " XP";

// Table
const leaderboardBody = document.getElementById("leaderboardBody");

leaderboardBody.innerHTML = "";

players.forEach((player,index)=>{

    const row = document.createElement("tr");

    let medal="";

    if(index==0){

        medal="🥇";

    }else if(index==1){

        medal="🥈";

    }else if(index==2){

        medal="🥉";

    }else{

        medal=index+1;

    }

    row.innerHTML=`

        <td>${medal}</td>

        <td>${player.name}</td>

        <td>

            <span class="xp">

                ${player.xp} XP

            </span>

        </td>

    `;

    leaderboardBody.appendChild(row);

function goBack(){

    window.history.back();

}

});

console.log("Leaderboard Loaded Successfully");