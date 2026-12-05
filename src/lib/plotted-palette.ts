import { readFileSync } from "node:fs";
import { join } from "node:path";

const tokens = readFileSync(
  join(process.cwd(), "src/styles/plotted-tokens.css"),
  "utf8",
);

function color(name: string) {
  const value = tokens.match(
    new RegExp("--" + name + ":\\s*(#[0-9a-f]{6});", "i"),
  )?.[1];
  if (!value) throw new Error("Missing Plotted colour token " + name);
  return value;
}

export const plottedPalette = {
  dark: {
    background: color("dark-bg"),
    ink: color("dark-ink"),
    ink2: color("dark-ink-2"),
    lattice: color("dark-lattice"),
    rule: color("dark-rule"),
  },
  light: { background: color("light-bg") },
};
