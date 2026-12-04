export function checkLaunchHtml(path, html, document) {
  if (html.includes("[PLACEHOLDER")) {
    throw new Error("Launch guard: placeholder text in " + path);
  }

  const head = [...elements(document)].find((node) => node.tagName === "head");
  const policies = head
    ? [...elements(head)]
        .filter(
          (node) =>
            node.tagName === "meta" &&
            attribute(node, "name")?.toLowerCase() === "robots",
        )
        .map((node) =>
          attribute(node, "content")
            ?.toLowerCase()
            .split(/[\s,]+/),
        )
    : [];

  if (
    [...elements(document)].some(
      (node) => attribute(node, "data-placeholder") === "true",
    ) &&
    !policies.some(
      (policy) => policy?.includes("noindex") || policy?.includes("none"),
    )
  ) {
    throw new Error(
      "Launch guard: a flagged placeholder has no noindex directive in " + path,
    );
  }
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

function attribute(node, name) {
  return node.attrs.find((entry) => entry.name === name)?.value;
}
