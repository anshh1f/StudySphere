function updateClock(){

const now=new Date();

const time=now.toLocaleTimeString();

const date=now.toDateString();

document.getElementById("clock").innerHTML=time;

document.getElementById("date").innerHTML=date;

}

setInterval(updateClock,1000);
function goBack(){

    window.history.back();

}

updateClock();