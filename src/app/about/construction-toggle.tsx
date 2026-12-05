"use client";

import { useState } from "react";

export function ConstructionToggle() {
  const [shown, setShown] = useState(false);
  return (
    <button
      className="construction-toggle action-link"
      type="button"
      data-construction-toggle
      aria-pressed={shown}
      aria-controls="about-construction-frame about-construction-marks about-construction-readout about-construction-notes"
      onClick={() => setShown((shown) => !shown)}
    >
      {shown ? "Hide construction" : "Show construction"}
    </button>
  );
}
