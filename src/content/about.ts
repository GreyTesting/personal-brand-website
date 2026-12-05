import { syntheticContent } from "../lib/synthetic";
import { syntheticAboutApproach, syntheticSecurityThinking } from "./synthetic";

const placeholderApproach = [
  "[PLACEHOLDER: How I approach engineering work, in the owner’s words. Paragraph 1 of 3.]",
  "[PLACEHOLDER: Paragraph 2 of 3.]",
  "[PLACEHOLDER: Paragraph 3 of 3.]",
];

export const aboutApproach = syntheticContent
  ? syntheticAboutApproach
  : placeholderApproach;

const placeholderSecurityThinking = {
  intro:
    "[PLACEHOLDER: One or two sentences, in the owner’s words, on why security is part of how I build things. No employer, client or incident detail.]",
  method:
    "This site tries to practise what it describes. It loads no trackers, analytics or third-party scripts, and its fonts are served from the same place as its pages. The tools run entirely in your browser. Nothing you paste into them is sent or stored, and each tool states its limits. How to report a security problem with the site is on the ",
  outro:
    "[PLACEHOLDER: Optional. One sentence pointing to verified security-relevant work on the Experience page or in Writing, once the owner has confirmed it.]",
};

export const securityThinking = syntheticContent
  ? { ...placeholderSecurityThinking, ...syntheticSecurityThinking }
  : placeholderSecurityThinking;

export const figureMethod =
  "Each figure on this site is drawn by a small program from the name of the thing it belongs to. The same name always gives the same figure. The route follows fixed rules: it moves on a grid in straight lines and 45-degree cuts, turns by 45 or 90 degrees, keeps clear of the frame and never touches itself. The line under each figure reports what was actually drawn: the name it was drawn from, its number of segments and its length in grid units.";

export function figureProvenance(effectiveSeed: string) {
  return (
    "The figures are drawn when the site is built, not in your browser. The figure beside this text was drawn from “" +
    effectiveSeed +
    "”."
  );
}
