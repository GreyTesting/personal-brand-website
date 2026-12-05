"use client";

import dynamic from "next/dynamic";

import type { AvailableTool } from "./manifest";

/**
 * Shown until the browser-only tool mounts, and as the message when scripting
 * is off. With scripting on, CSS gives it the tool's initial height so the
 * page doesn't shift when the tool replaces it.
 */
function ToolFallback({ slug }: { slug: AvailableTool["slug"] }) {
  return (
    <p className="tool-loading" data-tool={slug}>
      This tool runs in your browser and needs JavaScript.
    </p>
  );
}

const components = {
  "text-encode": dynamic(() => import("./text-encode"), {
    ssr: false,
    loading: () => <ToolFallback slug="text-encode" />,
  }),
  "token-inspector": dynamic(() => import("./token-inspector"), {
    ssr: false,
    loading: () => <ToolFallback slug="token-inspector" />,
  }),
} satisfies Record<AvailableTool["slug"], React.ComponentType>;

export function ToolComponent({ slug }: { slug: AvailableTool["slug"] }) {
  const Component = components[slug];
  return <Component />;
}
