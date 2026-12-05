# Content requirements before Gate B (owner checklist)

**For:** Callum Grey (owner). **Prepared by:** P01. **Date:** 2026-12-05.

Every `[PLACEHOLDER: …]` on the site is waiting for something on this list. **Nothing here has been invented: the site holds only what you supply and approve.** Today the only verified fact is the name "Callum Grey".

**How to supply it:**
- Send it privately to M00 (not in a public issue or PR comment).
- M00 places it in `docs/brand/content-fixture.md` and the content files, through a PR that you approve.
- Anything marked **Keep out** must never be sent for the repository, which is public.

## 1. Decisions first (they shape everything else)
| # | Decision | Notes |
|---|---|---|
| D1 | **Project and tool slugs** (short URL names, for example `ledger-of-changes`) | **A slug is also the seed of that item’s figure.** Changing it later changes the drawing. Lower-case words and hyphens, 2–5 words, no personal or employer names |
| D2 | **Name employers, or describe them?** For example "A financial services organisation" | Either is fine. Naming one needs to be allowed by that employer’s policy |
| D3 | **Public email address on the site: yes or no**, and which address | If yes, consider a dedicated address. If no, the Contact page uses profile links only |
| D4 | **Profile links:** which ones (GitHub, LinkedIn, others) | Exact public URLs |
| D5 | **Domain** (D-021 prefers `callumgrey.dev`; not purchased) | Needed for the canonical URL, social images and the security contact |
| D6 | **The "Text hasher" tool:** build it, or drop it | It's hidden until built (cycle-03-brief §2.7) |
| D7 | **The F11b construction view:** A, B or neither | After P01’s prototype review |

## 2. Per page: exact fields
**Lengths are targets the layout is tested against.** Sentence case and plain British English throughout (DESIGN §9).

### Home and profile
- [ ] **Role line:** one line, at most 70 characters. Example of *form* only: "Engineer working across …".
- [ ] **Intro:** at most 40 words, first person. What you do and what the site holds.
- [ ] **Current focus:** one line, at most 80 characters (About).

### About
- [ ] **Approach:** 3 paragraphs, 60–120 words each, in your words. How you work, not a CV.
- [ ] **Security thinking:** 1–2 sentences on why security is part of how you build. Optionally 1 closing sentence pointing to verified work. The middle paragraph about the site is already written and true.
- [ ] **Approval** of "How the figures are made" and the Colophon "Figures" text (drafted by P01, PR #10).

### Experience (one block per role; newest first)
- [ ] **Role title**, exactly as held.
- [ ] **Organisation:** a name or a description (D2).
- [ ] **Dates:** start and end as `YYYY-MM`, or "present".
- [ ] **Scope:** 1–2 sentences, at most 220 characters.
- [ ] **Highlights:** 2 per role, at most 120 characters each, each one you could evidence if asked.
- [ ] Say which roles or highlights are **security-relevant** (D-010), if any.

### Projects (for each; 2–6 projects suit the layout)
- [ ] **Slug** (D1) and **title**, **at most 60 characters (a hard limit)**. Longer titles wrap to a third line and push the project title below the first screen on a 1280 × 800 laptop (DESIGN §7.3 detail cap; cycle-03-brief F6). If a name needs more, put the rest in the summary.
- [ ] **Summary:** 1 sentence, at most 200 characters.
- [ ] **Year** (`YYYY`, or `YYYY–YYYY`), **role** (for example "Sole engineer"), **type** (Software, System or Research), and **stack** (at most 6 items).
- [ ] **Context** (2–3 sentences), **constraints** (honest limits), **approach** (3 short paragraphs on key decisions and trade-offs) and **outcome** (a verified result, or leave it out).
- [ ] **Links:** public URLs only (source or write-up), and you confirm each one resolves.
- [ ] **Permission:** you have the right to describe it publicly. Work done for an employer or client needs their consent, or must be described without confidential detail.

### Writing (for each article)
- [ ] **Slug, title** (at most 70 characters), **dek** (1 sentence, at most 140 characters) and **publication date** (`YYYY-MM-DD`).
- [ ] **Body** in Markdown, with at most one footnote or sidenote per paragraph. Any code samples must be synthetic.
- [ ] Or decide to launch with **no articles**. P01 and M00 then specify how Writing is shown, or whether it is hidden until the first article.

### Contact, footer, Colophon and Security
- [ ] **Contact sentence:** 1–2 sentences on how you prefer to be reached, and the email decision (D3).
- [ ] **Footer:** the copyright year and the profile links (D4).
- [ ] **Security page:** confirm the reporting route (GitHub private vulnerability reporting), or give a dedicated security contact.
- [ ] **Structured data (Person):** name, site URL, job title and `sameAs` links, verified values only.

## 3. What must be verified
- [ ] Every date, title, organisation and highlight matches your own records.
- [ ] Every outcome or number is supportable. Leave it out rather than estimate.
- [ ] Every link is public and resolves.
- [ ] Nothing breaches an NDA, employer policy or client confidentiality.

## 4. Keep out of the repository (never send for the site)
- Home address, phone number, date of birth, and any identity or account numbers.
- Private or work email addresses you don’t want public. Credentials, tokens, keys, or screenshots that contain them.
- Client or customer names, internal system names, incident details, unpublished figures, and anything under NDA.
- Personal details used as seeds: places, years or names in slugs (rejected in Cycle 02.5).
- Photos. No portrait is used (D-020).

## 5. Not needed from you
- Images, icons or illustrations: the figures are generated.
- Social preview images: they are built from the figures.
- Analytics or tracking IDs: the site has none, by design.
