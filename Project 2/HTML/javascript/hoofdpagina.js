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
}
countdown()
setInterval(countdown, 1000);

const greetingtoday = new Date();
const greeting = greetingtoday.getHours();
function greet() {
    if (greeting >= 0 && greeting <= 6){
        console.log("0-6 O'Clock");
        document.getElementById("countdowntext").textContent = "Goedenacht, Deadline Verstrijkt Over:";
    } if (greeting >= 6 && greeting <= 12){
        console.log("6-12 O'Clock");
        document.getElementById("countdowntext").textContent = "Goedemorgen, Deadline Verstrijkt Over:";
    } if(greeting >= 12 && greeting <= 18){
        console.log("12-18 O'Clock");
        document.getElementById("countdowntext").textContent = "Goedemiddag, Deadline Verstrijkt Over:";
    } if (greeting >=18 && greeting <= 24){
        console.log("18-24 O'Clock");
        document.getElementById("countdowntext").textContent = "Goedenavond, Deadline Verstrijkt Over:";
    }}  
greet();
