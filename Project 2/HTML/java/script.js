function theme() {
    const darkmode = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", darkmode ? "dark" : "light");
    if(darkmode === true){
        document.querySelector(".colortoggle").textContent = "Light Mode";{
            console.log("dark mode text changed to lightmode after interacting with the button");
        }
    }else if (darkmode === false) {
        document.querySelector(".colortoggle").textContent = "Dark Mode";{
            console.log("light mode text changed to dark mode after interacting with the button");
        }
    }}
const savedtheme = localStorage.getItem("theme");
    if(savedtheme === "dark"){
        document.querySelector(".colortoggle").textContent = "Light Mode";{
            console.log("The Dark Mode text have changed to light mode");
        }
        document.body.classList.add("dark-theme");{
            console.log("The theme is turned dark-theme after refreshing")}
    }else{ 
        console.log("theme stayed light mode after refreshing");
    }

function cookies() {
    const accepted = confirm("Deze website gebruikt cookies. Ga je akkoord?");
    localStorage.setItem("cookies", accepted ? "accepted" : "declined");
    if (accepted) {
        alert("cookies worden geaccepteerd");
        console.log("cookies worden geaccepteerd");
    } else {
        alert("cookies worden geweigerd");
        console.log("cookies worden geweigerd");
    }
}
const savedcookies = localStorage.getItem("cookies");
if (savedcookies === null) {
    cookies();
}
