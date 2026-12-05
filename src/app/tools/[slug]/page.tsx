import { notFound } from "next/navigation";

import { Breadcrumb, Copy } from "../../../components/presentation";
import { pageMetadata } from "../../../lib/metadata";
import { entryPath, pages } from "../../../lib/site";
import { ToolComponent } from "../../../tools/components";
import {
  tools,
  toolPrivacy,
  type AvailableTool,
} from "../../../tools/manifest";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
const available = tools.filter(
  (tool): tool is AvailableTool => tool.status === "available",
);

export function generateStaticParams() {
  return available.map(({ slug }) => ({ slug }));
}

async function getTool(params: Props["params"]) {
  const { slug } = await params;
  const tool = available.find((entry) => entry.slug === slug);
  if (!tool) notFound();
  return tool;
}

export async function generateMetadata({ params }: Props) {
  const tool = await getTool(params);
  return pageMetadata({
    ...tool,
    description: tool.summary,
    href: entryPath("tools", tool.slug),
  });
}

export default async function ToolPage({ params }: Props) {
  const tool = await getTool(params);
  return (
    <article className="baseline lattice">
      <div className="tool-page flow">
        <Breadcrumb href={pages.tools.href}>Tools</Breadcrumb>
        <h1>{tool.title}</h1>
        <p className="lede">
          <Copy>{tool.summary}</Copy>
        </p>
        <p>{toolPrivacy}</p>
        {tool.limitations.map((line) => (
          <p key={line} className="secondary">
            {line}
          </p>
        ))}
        <ToolComponent slug={tool.slug} />
      </div>
    </article>
  );
}
