import { notFound } from "next/navigation";

import { WrittenContent } from "../../../components/content";
import { insights } from "../../../content/catalog";
import { pageMetadata } from "../../../lib/metadata";
import { entryPath } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = insights.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return pageMetadata({
    ...entry,
    description: entry.summary,
    href: entryPath("insights", entry.slug),
  });
}

export default async function DetailPage({ params }: Props) {
  return (
    <WrittenContent entry={await getEntry(params)} collection="insights" />
  );
}
