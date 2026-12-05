export function checkLaunchHtml(path, html, document) {
  if (html.includes("[PLACEHOLDER")) {
    throw new Error("Launch guard: placeholder text in " + path);
  }
  if (isSyntheticDocument(document)) {
    throw new Error(
      "Launch guard: synthetic fixture content cannot be indexed, in " + path,
    );
  }

  const policies = robotsPolicies(document);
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

// Every page of a synthetic design-review export must carry noindex,
// whatever the launch flag says.
export function checkSyntheticHtml(path, document) {
  if (
    !robotsPolicies(document).some(
      (policy) => policy?.includes("noindex") || policy?.includes("none"),
    )
  ) {
    throw new Error(
      "Synthetic guard: a synthetic page has no noindex directive in " + path,
    );
  }
}

export function isSyntheticDocument(document) {
  return [...elements(document)].some(
    (node) =>
      node.tagName === "html" &&
      attribute(node, "data-site-synthetic") === "true",
  );
}

function robotsPolicies(document) {
  const head = [...elements(document)].find((node) => node.tagName === "head");
  return head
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
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

function attribute(node, name) {
  return node.attrs.find((entry) => entry.name === name)?.value;
}
