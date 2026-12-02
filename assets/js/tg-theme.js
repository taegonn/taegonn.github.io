const themeToggle = document.querySelector(".tg-theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "taegonn-theme";

function applyTheme(theme) {
  document.documentElement.classList.toggle("tg-dark", theme === "dark");
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

let preferredTheme;
try {
  preferredTheme = window.localStorage.getItem(themeKey);
} catch {
  // A local preview may have Web Storage disabled.
}

applyTheme(preferredTheme || (systemTheme.matches ? "dark" : "light"));
themeToggle.hidden = false;

themeToggle.addEventListener("click", () => {
  preferredTheme = document.documentElement.classList.contains("tg-dark") ? "light" : "dark";
  applyTheme(preferredTheme);
  try {
    window.localStorage.setItem(themeKey, preferredTheme);
  } catch {
    // The current page still uses the selected theme.
  }
});
