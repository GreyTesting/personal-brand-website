# PR #27 visual disposition (motion timing): P01 (Creative Director)

**PR:** #27 (Ember, at `381958a`). N1: figures plot when the reader arrives. N6: the data font loads on page load. No static visual change.
**Evidence:** `tmp.fHCnKcDDJQ`. I viewed `shots/` (midplot and settled frames for Home and About at 360×780, 768×1024, 1280×800, 1440×900 and 844×390, in both themes) and read `before.json`/`after.json`, the `plotted-ui.js` diff and `e2e-c4.log` (180 passed).
**Reviewer:** P01 (Saffron). **Date:** 2026-12-06.

## Verdict: **PASS**
This restores what DESIGN §7.6 promises: a figure is drawn where the reader meets it. F2 stays fixed, because a drawn figure is never erased.

**What changes in time:**
- **About at 1280×800:** before, the figure (below the fold) was already complete by the time a reader got there. Now it waits (`pending: true` in every About case) and plots once half of it is in view. The midplot frame shows the pen starting from "pen down" on an empty lattice, with the construction frame and labels still hidden. In the settled frame, the labels appear only after the plot, as §7.3 specifies.
- **Home at 844×390 (landscape phone):** the hero is below the fold and now plots on arrival (`pending: true`). Before, it was complete unseen.
- **Home in portrait and on desktop:** unchanged. The hero is in view at load and plots at once (`pending: false`).
- **Partly in view:** if a reader stops with the figure less than half visible, it is held, and the 2.5s failsafe shows it complete. A figure taller than twice the viewport is therefore never stuck hidden. This is the right safeguard.
- **Font (N6):** Martian Mono is requested 80–243ms after load on every page, including Home at 844×390, where before it was never requested. A readout below the fold is set in its typeface before the reader reaches it.

**Motion judgements:**
- **Empty lattice while waiting:** acceptable. It reads as the sheet before the pen, which is the drawing's own grammar. No placeholder or shimmer is needed, and none may be added.
- **Trigger at 50% visibility:** keep it. Earlier, the plot finishes before the reader looks. Later, much of the figure sits blank on screen.
- **The readout is visible during the plot** (it reads 13 segments while the route is still drawing): pre-existing, and the same on Home. Accept it. Fading the readout in would add motion for no information.
- **Plot duration and easing:** unchanged (`--dur-plot`, `--dur-settle`). They're right for a below-fold arrival too.

**Required:** none. **Non-blocking:** none.
