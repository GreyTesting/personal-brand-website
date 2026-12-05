// Design-review fixture mode. Only `SITE_SYNTHETIC=true` at build or dev time
// swaps in the fictional long-content fixture from src/content/synthetic.ts.
// The default build never sets it, and a synthetic build can never be indexed:
// src/lib/site.ts refuses SITE_INDEXABLE=true with it, and the postbuild
// guard (scripts/launch-guard.mjs) fails on any synthetic export in launch
// mode or any synthetic page without noindex.
export const syntheticContent = process.env.SITE_SYNTHETIC === "true";

export const syntheticNotice =
  "Synthetic content. Every title, organisation, date and paragraph on this page is fictional text for design review. None of it describes Callum Grey.";
