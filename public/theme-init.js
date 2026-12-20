// Applies the saved theme before the first paint, so visitors who chose the
// dark theme do not see a light flash while React loads. Loaded as an external
// file because the Content-Security-Policy does not allow inline scripts.
// Must use the same storage key as THEME_STORAGE_KEY in src/config/storageKeys.ts.
(function () {
  try {
    var theme = window.localStorage.getItem("arras-theme");
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
    }
  } catch (e) {
    // Storage blocked: React applies the default theme.
  }
})();
