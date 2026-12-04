"use client";

import dynamic from "next/dynamic";

import type { AvailableTool } from "./manifest";

function ToolFallback() {
  return <p>This tool runs in your browser and needs JavaScript.</p>;
}

const components = {
  "text-encode": dynamic(() => import("./text-encode"), {
    ssr: false,
    loading: ToolFallback,
  }),
  "token-inspector": dynamic(() => import("./token-inspector"), {
    ssr: false,
    loading: ToolFallback,
  }),
} satisfies Record<AvailableTool["slug"], React.ComponentType>;

export function ToolComponent({ slug }: { slug: AvailableTool["slug"] }) {
  const Component = components[slug];
  return <Component />;
}
