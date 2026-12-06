/* global document, window, sessionStorage, IntersectionObserver, MutationObserver, ResizeObserver, SVGPathElement, FontFace, fetch */
(() => {
  const root = document.documentElement;
  const main = document.querySelector("main");
  const menu = document.getElementById("mobile-menu");
  const menuButton = document.querySelector("[data-menu-open]");
  const menuClose = menu.querySelector("[data-menu-close]");
  const firstLink = menu.querySelector("nav a");
  // The last tab stop is the checked radio of the menu's theme control.
  const lastStop = () =>
    menu.querySelector("[data-theme-control] input:checked") ??
    Array.from(menu.querySelectorAll("a")).pop();
  const desktop = window.matchMedia("(min-width: 768px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let plotObserver;
  let sequenceObserver;
  let observedPlot;
  let observedSequence;

  root.dataset.plottedUi = "";
  const syncThemeControls = (theme) => {
    for (const input of document.querySelectorAll(
      '[data-theme-control] input[value="' + theme + '"]',
    ))
      input.checked = true;
  };
  syncThemeControls(root.dataset.theme || "system");

  document.addEventListener("change", ({ target }) => {
    if (!target.matches("[data-theme-control] input")) return;
    window.setPlottedTheme(target.value);
    syncThemeControls(target.value);
  });

  menuButton.addEventListener("click", () => {
    menu.showModal();
    firstLink.focus();
  });
  menuClose.addEventListener("click", () => menu.close());
  menu.addEventListener("close", () => {
    if (!desktop.matches) menuButton.focus();
  });
  desktop.addEventListener("change", () => {
    if (desktop.matches && menu.open) menu.close();
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) menu.close();
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    if (event.shiftKey && document.activeElement === menuClose) {
      event.preventDefault();
      lastStop().focus();
    } else if (!event.shiftKey && document.activeElement === lastStop()) {
      event.preventDefault();
      menuClose.focus();
    }
  });

  let dataFont;

  // Readouts use Martian Mono, fetched at low priority once the page has
  // loaded rather than when a readout scrolls into view, so the typeface is
  // in place before the reader reaches a readout below the fold.
  function loadDataFont() {
    if (dataFont || !window.FontFace || !main.querySelector(".data")) return;
    dataFont = fetch("/fonts/martian-mono-latin.woff2", { priority: "low" })
      .then((response) => {
        if (!response.ok) throw new Error("Font unavailable");
        return response.arrayBuffer();
      })
      .then((bytes) =>
        new FontFace("Martian Mono", bytes, {
          weight: "400",
          stretch: "87.5%",
        }).load(),
      )
      .then((face) => document.fonts.add(face))
      .catch(() => {
        // The metric-adjusted monospace fallback stays available.
      });
  }

  let initialSync = true;

  function syncEnhancements() {
    if (document.readyState === "complete") loadDataFont();
    const plot = main.querySelector("[data-plot-motion]");
    if (plot !== observedPlot) {
      plotObserver?.disconnect();
      observedPlot = plot;
      if (plot) observePlot(plot);
      else delete root.dataset.plotPending;
    }
    const sequence = main.querySelector("[data-sequence]");
    if (sequence !== observedSequence) {
      sequenceObserver?.disconnect();
      observedSequence = sequence;
      if (sequence) observeSequence(sequence);
    }
    initialSync = false;
  }

  function observePlot(plot) {
    // A hold left by the previous page must not hide a figure that is drawn.
    if (!initialSync) delete root.dataset.plotPending;
    if (reduce.matches || !window.IntersectionObserver) return;
    const key = "plotted-drawn:" + window.location.pathname;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      // Observation still runs once for the current visit.
    }
    const svg = plot.querySelector("svg");
    const route = plot.querySelector(".plot-route");
    if (!(route instanceof SVGPathElement)) return;
    if (!initialSync && window.holdPlottedFigure) {
      // After client navigation, hide the figure before the next paint, as
      // the head script does on first load.
      window.holdPlottedFigure();
    } else if (!("plotPending" in root.dataset)) {
      // The failsafe has already shown the finished figure: a drawing never
      // un-draws.
      return;
    }
    plotObserver = new IntersectionObserver(
      ([entry], observer) => {
        if (entry.intersectionRatio < 0.5) {
          if (!("plotPending" in root.dataset)) {
            // The failsafe showed the finished figure: it stays drawn.
            observer.disconnect();
          } else if (entry.isIntersecting) {
            // In view but not yet half visible: if the reader stops here, the
            // failsafe shows the finished figure after 2.5 s.
            window.holdPlottedFigure?.();
          } else {
            // Out of view: wait, hidden, and plot when the reader arrives.
            window.releasePlottedFailsafe?.();
          }
          return;
        }
        observer.disconnect();
        // The failsafe showed the finished figure before it came into view.
        if (!("plotPending" in root.dataset)) return;
        const matrix = route.getScreenCTM();
        if (reduce.matches || !matrix) {
          delete root.dataset.plotPending;
          return;
        }
        // Non-scaling strokes use viewport units for their dash.
        const distance =
          route.getTotalLength() * Math.hypot(matrix.a, matrix.b);
        plot.style.setProperty("--plot-distance", String(distance + 1));
        plot.dataset.drawing = "";
        delete root.dataset.plotPending;
        try {
          sessionStorage.setItem(key, "1");
        } catch {
          // Keep the settled view available without session storage.
        }
      },
      { threshold: [0, 0.5] },
    );
    plotObserver.observe(svg);
  }

  function observeSequence(sequence) {
    const path = sequence.querySelector(".sequence-drawing path");
    const markers = Array.from(
      sequence.querySelectorAll("[data-sequence-baseline]"),
    );
    const redraw = () => {
      const frame = sequence.getBoundingClientRect();
      const ys = markers.map(
        (marker) => marker.getBoundingClientRect().top - frame.top,
      );
      // Separator rules: the top edge of every entry after the first.
      const rules = markers.map(
        (marker) =>
          marker.closest(".experience-entry").getBoundingClientRect().top -
          frame.top,
      );
      if (ys.length < 2) return;
      const dot = markers[0]
        .querySelector(".sequence-dot")
        .getBoundingClientRect();
      const x = dot.left + dot.width / 2 - frame.left;
      const step = parseFloat(
        window.getComputedStyle(sequence).getPropertyValue("--sequence-step"),
      );
      const chamfers = " l" + step + " " + step + " v4 l" + -step + " " + step;
      let route = "M" + x + " " + ys[0];
      for (let index = 1; index < ys.length; index++) {
        // Centre the step (height 2 * step + 4) on the rule between entries.
        const y = rules[index] - step - 2;
        route += " V" + y + chamfers + " V" + ys[index];
      }
      path.setAttribute("d", route);
    };
    sequenceObserver = new ResizeObserver(redraw);
    sequenceObserver.observe(sequence);
    redraw();
    document.fonts.ready.then(redraw);
  }

  new MutationObserver(syncEnhancements).observe(main, {
    childList: true,
    subtree: true,
  });
  syncEnhancements();
  if (document.readyState !== "complete")
    window.addEventListener("load", loadDataFont, { once: true });
})();
