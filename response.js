console.log("✅ response.js is now loaded by browser");

document.addEventListener("DOMContentLoaded", () => {

  const toggleBtn = document.getElementById("themeToggle");

  if (!toggleBtn) return;

  let theme = localStorage.getItem("theme") || "dark";
  applyTheme(theme);

  toggleBtn.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
    applyTheme(theme);
  });

  function applyTheme(mode) {
    if (mode === "dark") {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
      toggleBtn.innerText = "☀️ Light Mode";
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
      toggleBtn.innerText = "🌙 Dark Mode";
    }
  }
});
