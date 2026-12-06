(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = "ahrar-portfolio-theme";

  if (!toggle) {
    console.error("Theme toggle button is missing.");
    return;
  }

  function readThemePreference() {
    try {
      return window.localStorage.getItem(storageKey) === "light" ? "light" : "dark";
    } catch (error) {
      console.error("Could not read the saved theme preference.", error);
      return "dark";
    }
  }

  function applyTheme(theme, savePreference = false) {
    root.dataset.theme = theme;
    const nextTheme = theme === "light" ? "dark" : "light";
    const label = `Switch to ${nextTheme} mode`;
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
    if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#f4f8fc" : "#020817");

    if (savePreference) {
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch (error) {
        console.error("Could not save the theme preference.", error);
      }
    }
  }

  applyTheme(readThemePreference());
  toggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "light" ? "dark" : "light", true);
  });
})();
