function theme() {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    updateThemeButton(isDarkMode);
}  
function updateThemeButton(isDarkMode) {
    const button = document.querySelector(".colortoggle");
    if (button) {
        button.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
    }}
document.addEventListener("DOMContentLoaded", function () {
    const isDarkMode = localStorage.getItem("theme") === "dark";
    document.body.classList.toggle("dark-mode", isDarkMode);
    updateThemeButton(isDarkMode);
});