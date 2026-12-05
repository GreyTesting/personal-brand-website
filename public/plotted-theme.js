/* global document, window, localStorage, sessionStorage */
(() => {
  const root = document.documentElement;
  const colors = Array.from(
    document.querySelectorAll("meta[data-theme-color]"),
  );
  const lightMode = "(prefers-color-scheme: light)";
  const darkMode = "not " + lightMode;

  function apply(theme) {
    if (theme === "system") delete root.dataset.theme;
    else root.dataset.theme = theme;
    for (const meta of colors) {
      const color = meta.dataset.themeColor;
      meta.media =
        theme === "system"
          ? color === "light"
            ? lightMode
            : darkMode
          : color === theme
            ? "all"
            : "not all";
    }
  }

  try {
    const saved = localStorage.getItem("plotted-theme");
    if (saved === "dark" || saved === "light") apply(saved);
  } catch {
    // The stylesheet follows the system preference when storage is unavailable.
  }

  window.setPlottedTheme = (theme) => {
    apply(theme);
    try {
      localStorage.setItem("plotted-theme", theme);
    } catch {
      // Apply the choice even when it cannot be persisted.
    }
  };

  try {
    if (
      window.IntersectionObserver &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("plotted-drawn:" + window.location.pathname)
    ) {
      root.dataset.plotPending = "";
      window.setTimeout(() => delete root.dataset.plotPending, 2500);
    }
  } catch {
    // Show the static figure in restricted browsing contexts.
  }
})();
