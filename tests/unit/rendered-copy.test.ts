import { createElement } from "react";
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import About from "../../src/app/about/page";
import Colophon from "../../src/app/colophon/page";
import Contact from "../../src/app/contact/page";
import Experience from "../../src/app/experience/page";
import Home from "../../src/app/page";
import NotFound from "../../src/app/not-found";
import Projects from "../../src/app/projects/page";
import Project from "../../src/app/projects/[slug]/page";
import Security from "../../src/app/security/page";
import Tools from "../../src/app/tools/page";
import Writing from "../../src/app/writing/page";
import Article from "../../src/app/writing/[slug]/page";
import { plotLattices } from "../../src/lib/plot";
import { plotSearchLimits } from "../../src/lib/plot-search";

function* textNodes(node: DefaultTreeAdapterTypes.Node): Iterable<string> {
  if (
    "tagName" in node &&
    ["code", "pre", "script", "style"].includes(node.tagName)
  )
    return;
  if (node.nodeName === "#text" && "value" in node) yield node.value;
  if ("childNodes" in node) {
    for (const child of node.childNodes) yield* textNodes(child);
  }
}

it("renders typographic quotation marks in prose and preserves machine data", async () => {
  const pages = [
    createElement(Home),
    createElement(About),
    createElement(Projects),
    createElement(Tools),
    createElement(Writing),
    createElement(Contact),
    createElement(Experience),
    createElement(Colophon),
    createElement(Security),
    createElement(NotFound),
    await Project({ params: Promise.resolve({ slug: "ledger-of-changes" }) }),
    await Article({
      params: Promise.resolve({ slug: "threat-models-for-small-teams" }),
    }),
  ];
  const strings = pages.flatMap((page) => [
    ...textNodes(parseFragment(renderToStaticMarkup(page))),
  ]);
  expect(strings.filter((text) => /["']/.test(text))).toEqual([]);
});

it("renders the actual figure lattice and retry limits in the Colophon", () => {
  const { hero, item } = plotLattices;
  const { attempts, suffixes } = plotSearchLimits;
  const copy = renderToStaticMarkup(createElement(Colophon));
  expect(copy).toContain(hero.columns + " × " + hero.rows + " cells");
  expect(copy).toContain(item.columns + " × " + item.rows + " for the others");
  expect(copy).toContain("up to " + attempts + " routes");
  expect(copy).toContain("seed~" + suffixes);
  expect(copy).toContain("[PLACEHOLDER: repository URL]");
});
