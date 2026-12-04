"use client";

import dynamic from "next/dynamic";

import type { AvailableTool } from "./manifest";

const components = {
  "text-encode": dynamic(() => import("./text-encode"), {
    ssr: false,
    loading: () => <p role="status">Loading the tool…</p>,
  }),
} satisfies Record<AvailableTool["slug"], React.ComponentType>;

export function ToolComponent({ slug }: { slug: AvailableTool["slug"] }) {
  const Component = components[slug];
  return <Component />;
}
