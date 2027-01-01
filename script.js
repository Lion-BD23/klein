
document.addEventListener("DOMContentLoaded", function () {
    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) return;

    // Load the visitor's saved preference
    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("websiteTheme") || "dark";
    } catch (error) {}

    function applyTheme(theme) {
        document.body.classList.toggle("light-mode", theme === "light");

        themeButton.textContent =
            theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";

        themeButton.setAttribute(
            "aria-label",
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
        );
    }

    applyTheme(savedTheme);

    // Switch between dark and light
    themeButton.addEventListener("click", function () {
        const newTheme = document.body.classList.contains("light-mode")
            ? "dark"
            : "light";

        applyTheme(newTheme);

        try {
            localStorage.setItem("websiteTheme", newTheme);
        } catch (error) {}
    });
});
