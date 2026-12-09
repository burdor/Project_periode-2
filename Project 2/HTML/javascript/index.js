function countdown() {
    const today = new Date();
    const projectend = new Date(2026,11,18);
    const project = (projectend - today);
    const totalseconds = Math.floor(project / 1000);
    const seconds = totalseconds % 60;
    const totalminutes = Math.floor(totalseconds / 60);
    const minutes = totalminutes % 60;
    const totalhours = Math.floor(totalminutes / 60);
    const hours = totalhours % 24;
    const totaldays = Math.floor(totalhours / 24);
    const days = totaldays % 7
    const weeks = Math.floor(totaldays /7);
    document.body.querySelector(".seconds").textContent = seconds + " seconden ";
    document.body.querySelector(".minutes").textContent = minutes + " minuten ";
    document.body.querySelector(".hours").textContent = hours + " uren ";
    document.body.querySelector(".days").textContent =  days + " dagen ";
    document.body.querySelector(".weeks").textContent =  weeks + " weken ";
    return Math.max(0, seconds);
}
countdown()
setInterval(countdown, 1000);

let BegroetingSavedName = localStorage.getItem("BegroetingName");
if (!BegroetingSavedName) {
    const BegroetinggreetingName = prompt("Wat is jouw naam?");
    if (BegroetinggreetingName !== null && BegroetinggreetingName.trim() !== "") {
        BegroetingSavedName = BegroetinggreetingName.trim();
        localStorage.setItem("BegroetingName", BegroetingSavedName);
    }
}

function greet() {
    const greeting = new Date().getHours();
    let greetingtext;
    if (greeting >= 0 && greeting  <= 6) {
        greetingtext = "Goedenacht, ";
        console.log("It's 0-6 O'Clock");
    } else if (greeting >= 6 && greeting  <= 12) {
        greetingtext = "Goedemorgen, ";
        console.log("It's 6-12 O'Clock");
    } else if (greeting >= 12 && greeting  <= 18) {
        greetingtext = "Goedemiddag, ";
        console.log("It's 12-18 O'Clock");
    } else  if (greeting >= 18 && greeting  <= 24   ){
        greetingtext = "Goedenavond, ";
        console.log("It's 18-24 O'Clock");

    }
    document.getElementById("countdowntext").textContent = greetingtext + BegroetingSavedName  + ". Tijd tot de deadline:";
}

greet();

