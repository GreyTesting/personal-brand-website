import { notFound } from "next/navigation";
import Link from "next/link";

import { Placeholder } from "../../../components/content";
import { pageMetadata } from "../../../lib/metadata";
import { entryPath, pages } from "../../../lib/site";
import { ToolComponent } from "../../../tools/components";
import { tools } from "../../../tools/manifest";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}

async function getTool(params: Props["params"]) {
  const { slug } = await params;
  const tool = tools.find((entry) => entry.slug === slug);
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
    <>
      <p>
        <Link href={pages.tools.href}>Back to Tools</Link>
      </p>
      <h1>{tool.title}</h1>
      <Placeholder show={tool.placeholder} />
      <p>{tool.summary}</p>
      <p>Category: {tool.category}</p>
      {tool.status === "available" ? (
        <ToolComponent slug={tool.slug} />
      ) : (
        <p>Planned</p>
      )}
    </>
  );
}
