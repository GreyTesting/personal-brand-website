# A guided tour of the design

**For:** the owner, before content goes in. **By:** P01 (Saffron), Creative Director. **Date:** 2026-12-06.
**Build:** `main` at `12f9f92`. **Time:** about 15 minutes.

At Gate A you approved a direction ("Plotted"), not a finished design. This tour shows what that direction became, so you can react quickly and specifically. Nothing changes until you decide.

## 1. How to look

- **Open http://127.0.0.1:4300** on this Mac. It serves the current `main`.
- **Phone size:** that address works only on this Mac, so make the browser window narrow (about 400px), or use the browser's device view. Try the **Menu** button at that width.
- **Theme:** the links **Dark · Light · System** are at the foot of every page (and in the phone menu). Look at each page in both themes. "System" follows your device setting.
- **Motion:** the large drawings draw themselves once, the first time you see them in a session. To see it again, open the page in a new tab or a private window.

**What not to judge:**
- Anything in square brackets, such as `[PLACEHOLDER: Quiet Hours]`, is stand-in text. It is there so nobody publishes made-up facts about you. Its wording, and usually its length, will change.
- The **shapes** of the project drawings. Each is drawn from the page's name, so real project names will bring new shapes. Judge the style, not the particular shape.

**What is the real design:** the type, colours, spacing, layout, the drawing style, the motion, the controls, and the plain interface copy (buttons, notes, "Next: …" links).

## 2. The idea in one paragraph

Every piece of work gets its own precise line drawing, which we call a **figure**. A small program draws it from the work's name, so the same name always gives the same drawing. It draws on a **lattice** (the faint grid of dots and small crosses), following fixed rules: straight lines, 45° corners, never touching itself. The name it was drawn from is its **seed**. Under each figure, a thin line of small monospaced text, the **readout**, reports true facts about the drawing (its seed, number of segments and length). The point: the imagery is computed, not borrowed. There are no stock photos, no padlocks or circuit boards, and no portrait (your decision, D-020). It says "engineer" by being exact, and the security side shows in how the site behaves, not in pictures (D-010). Everything around the figure is kept quiet so the figure is the one bold thing on a page.

## 3. Page by page

### Home: http://127.0.0.1:4300/

![Home, desktop, dark](01-home-desktop-dark.png)

- **Your name sits on the drawing's grid.** The first line of the name lines up exactly with a row of the figure's lattice. It is a quiet, exact touch: most people won't notice it, but the page feels "set" rather than placed.
- **The `callum-grey` figure is yours.** It is drawn from your name and appears here, on About and on link previews. It draws itself in the amber accent colour, then settles to the text colour.
- **Below:** Selected projects (each with a smaller figure), a live preview of the Token inspector, Writing, and a short contact close.

![Home, phone, light](02-home-phone-light.png)

![Home sections, desktop, light](03-home-sections-light.png)

- On a phone everything stacks; each project's figure sits above its title.
- **The Token inspector preview is deliberately quiet on Home.** Its warnings ("Unsecured.", "Expired.") are grey here and red only on the tool itself, so a visitor scanning your work doesn't meet a red warning panel (Cycle 04, N2).

### Projects: http://127.0.0.1:4300/projects/

![Projects, tablet, dark](04-projects-tablet-dark.png)

- **One row per project**: title, one-line summary, year, role, type, and its figure. No cards, boxes or tags (DESIGN §10).
- **The whole row is one link.** Hover a row on desktop, and tab through with the keyboard: the focus ring goes round the whole row.
- At tablet width the figure sits beside the words. Our critic, Kestrel, rated this the best list layout on the site.

### A project page: http://127.0.0.1:4300/projects/paper-trail/

![Project page, desktop, light](05-project-detail-light.png)

- **The figure comes first, large**, then the title, with a fact sheet (year, role, type, stack, links) in a right-hand column level with the title (D-028).
- **The title must be visible without scrolling** on a 1280×800 laptop. That is why the drawing's height is capped and why real project titles are limited to 60 characters (`docs/brand/content-requirements.md`). This placeholder title is longer than that, so it wraps to three lines.
- Then the body sections (Context, Constraints, Approach, Outcome) and "Next project".

### Tools and the Token inspector: http://127.0.0.1:4300/tools/ and http://127.0.0.1:4300/tools/token-inspector/

![Token inspector, dark](06-token-inspector-dark.png)

- **Tools are where the security side shows most.** Each tool says "Runs entirely in your browser. Nothing is sent or stored." and states its limits up front.
- **The tool explains what it finds in plain words.** Press "Use the sample token", then "Decode token". It reports that the sample is unsigned and expired, and why that matters. You confirmed this wording (D-035).
- **A tool page has no figure** (D-025). When someone is using a tool, the tool is the bold thing. The Tools list has figures, like Projects.
- The amber button is the only filled button on the site, and it appears only on tools.

### About: http://127.0.0.1:4300/about/

![About, the construction drawing, light](07-about-construction-light.png)

- **Your figure, shown as a working drawing**: numbered runs, joints, "pen down" and "pen up", a frame and a second readout, plus a plain list, "How this figure was built". This is variant B, which you chose (D-034). It is the only figure on the site drawn this way.
- **The explanation comes before the drawing.** On a phone you read how the figures are made before you see the numbered drawing.
- The sections are Approach, Security thinking and How the figures are made. The first two are almost all placeholder until your words arrive.

### Experience: http://127.0.0.1:4300/experience/

![Experience, dark](08-experience-dark.png)

- **A thin line, the "rail", joins your roles**, with a dot at each one. It steps aside with small 45° corners at each divider, so it borrows the figures' drawing language.
- **The rail is not a timeline to scale.** Gaps follow the amount of text, not the dates, so it implies nothing about how long you were anywhere.
- The dots are grey while an entry is a placeholder and turn to full text colour once you have confirmed it.

### Writing: http://127.0.0.1:4300/writing/ and an article, http://127.0.0.1:4300/writing/threat-models-for-small-teams/

![Writing, light](09-writing-light.png)

![An article, desktop, dark](10-article-dark.png)

- **The Writing list has no figures**, on purpose (D-025): dates and titles in a clean index. Dates use ordinary numbers, not code-style type, because the monospaced type is kept for machine data only (D-026).
- **Articles have notes in the margin on a wide screen** (see the "Back" note at the right) and normal footnotes on narrower screens.
- **Each article ends with a small figure**, drawn from its name, as a sign-off. Code blocks scroll sideways inside their box rather than wrapping.

### Contact: http://127.0.0.1:4300/contact/

![Contact, phone, dark](11-contact-phone-dark.png)

- **A short, quiet close, not a "Let's talk!" call to action**: one sentence, then the email address and profiles as plain links.
- Every link, including the footer and the theme options, has a tap area of at least 44×44 pixels (D-029). You can feel this on a phone.

### Security and Colophon: http://127.0.0.1:4300/security/ and http://127.0.0.1:4300/colophon/

![Security, light](12-security-light.png)

- **A visible security policy** (how to report a problem, and what it covers) is part of the brand promise.
- **The Colophon** names the two typefaces and their free licences, and explains exactly how the figures are generated. It is for the curious engineer.
- Both are plain text pages with no figure. Their character comes from type and space alone.

## 4. Fixed by rules, not taste

These are requirements or standing decisions. Changing them would cost a lot, or would break a promise the site makes.

- **Accessibility (WCAG 2.2 AA):** text contrast, a visible keyboard focus everywhere, 44px tap areas, and pages that still work at double text size on a small phone. Any colour change must still pass the contrast checks, so the accent can move, but only within limits.
- **Respect for "reduce motion":** if a visitor's device asks for less motion, nothing animates at all.
- **No tracking:** no analytics, no third-party scripts, and no fonts or files from other servers.
- **A strict browser security policy (CSP):** the site tells browsers to run only its own scripts. This rules out embedded widgets, such as social feeds or chat bubbles.
- **A size budget:** each page's code stays under a fixed limit, so it stays fast. Home is close to that limit, so new interactive features must be small.
- **Honest figures:** every figure is drawn from its page's name, follows published rules, and its readout reports true facts. We can't hand-pick a "nicer" shape for a project, or seed one from personal places or years (rejected earlier). The only lever is the page's name.
- **No invented facts:** placeholders stay until you supply and approve real content.

## 5. Open to your taste

These are genuinely yours to decide. Each can change without breaking the rules above.

1. **Overall:** does it feel like you? *Yes / nearly / no.* If not, a sentence on what feels off.
2. **Opening theme:** for a first-time visitor, *follow their device (current) / always dark / always light*?
3. **Accent colour (amber):** *keep / warmer / cooler / a different colour* (name it)?
4. **Typeface (Hanken Grotesk):** *keep / something with more character / something plainer*? And headings: *keep / lighter / heavier*?
5. **Your figure on Home:** *keep its size / bigger / smaller*?
6. **The lattice (grid dots and crosses inside figures):** *keep / fainter / crosses only*?
7. **The readouts under figures:** *keep everywhere / only on the larger figures / drop them*?
8. **The drawing motion:** *keep (1.2 seconds, once) / slower / quicker / no motion at all*?
9. **The Experience rail:** *keep / a plain list without it*?
10. **Home order** (Projects, Tools, Writing, Contact): *keep / a different order* (write it)?
11. **Interface copy** (buttons, notes, "Next: Experience", the contact sentence): *keep plain and short / a little warmer / even shorter*?
12. **The "CG" mark** in the header: *keep / try alternatives*?

## 6. Known weak spots

- **Much is unjudgeable until your content arrives.** About, Experience, Writing and Contact carry you as a person, and today they are all placeholders. Kestrel's last critique found these the most generic-looking pages. The fix is mostly your words, not more design.
- **About's first screen is text only.** Your figure is further down. Kestrel suggested adding a figure at the top, and carrying the grid into the type on the figure-free pages. You declined both (D-038). They stay declined unless seeing the pages changes your mind.
- **The Security page is thin**, and its title sits close to its first heading. I'll tidy that spacing in the next design pass. It doesn't need your decision.
- **The Colophon has a placeholder for the repository link.** Do you want the public source linked from the site? Say yes or no in your reply.
- **Link previews** (the image shown when the site is shared in a chat or social post) aren't visible in the browser. Each project gets its own, from its figure. They will only be worth judging with real titles.
- **The marks need a trademark similarity check** before launch (D-027). That isn't a taste question, but it could force a change to the "CG" mark later.

## 7. How to reply

Answer the questions by number ("3: warmer; 8: keep"), add free comments on anything, or both. Short answers are fine. Pointing at a URL and saying "this bit feels off" is useful too. I'll turn your answers into specific changes for you to approve. Nothing changes on the site until you decide.
