/* global document, window, localStorage, sessionStorage */
(() => {
  const root = document.documentElement;
  // Set before first paint, so CSS can reserve space for client-only tools.
  root.dataset.scripted = "";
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

  let failsafe;
  // Hide the plotting figure until it is plotted. If plotting has not started
  // after 2.5 s, show the finished figure and record it as drawn, so a later
  // intersection never erases it to plot again. The figure script releases
  // the failsafe for a figure outside the viewport, which then waits hidden
  // and plots where the reader meets it.
  window.releasePlottedFailsafe = () => window.clearTimeout(failsafe);
  window.holdPlottedFigure = () => {
    root.dataset.plotPending = "";
    window.clearTimeout(failsafe);
    failsafe = window.setTimeout(() => {
      if (!("plotPending" in root.dataset)) return;
      delete root.dataset.plotPending;
      try {
        sessionStorage.setItem(
          "plotted-drawn:" + window.location.pathname,
          "1",
        );
      } catch {
        // The figure observer also skips plotting once the hold has ended.
      }
    }, 2500);
  };

  try {
    if (
      window.IntersectionObserver &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("plotted-drawn:" + window.location.pathname)
    )
      window.holdPlottedFigure();
  } catch {
    // Show the static figure in restricted browsing contexts.
  }
})();
