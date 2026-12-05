import Link from "next/link";
import { notFound } from "next/navigation";

import { PlotFigure } from "../../../components/figure";
import { Breadcrumb, Copy } from "../../../components/presentation";
import { articleBody, writing, writingAliases } from "../../../content/catalog";
import { pageMetadata } from "../../../lib/metadata";
import { plotFromSeed } from "../../../lib/plot";
import { entryPath, pages } from "../../../lib/site";
import { sampleToken } from "../../../tools/sample-token";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [...writing.map(({ slug }) => slug), ...writingAliases.keys()].map(
    (slug) => ({ slug }),
  );
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  const article =
    writing.find((entry) => entry.slug === slug) ?? writingAliases.get(slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params);
  return pageMetadata({
    ...article,
    description: article.summary,
    href: entryPath("writing", article.slug),
  });
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const next = writing[(writing.indexOf(article) + 1) % writing.length];
  return (
    <article className="baseline article-page lattice">
      <div className="article-heading flow">
        <Breadcrumb href={pages.writing.href}>Writing</Breadcrumb>
        <h1>
          <Copy>{article.title}</Copy>
        </h1>
        <p className="small secondary tabular" data-entry-date>
          <Copy>{article.date}</Copy>
        </p>
        <p className="lede">
          <Copy>{article.summary}</Copy>
        </p>
      </div>
      <div className="article-body flow">
        <p>
          <Copy>{articleBody}</Copy>
        </p>
        <div className="noted-paragraph">
          <p>
            <Copy>{articleBody}</Copy>
          </p>
          <button
            type="button"
            className="sidenote-toggle"
            data-sidenote-toggle
            aria-expanded="false"
            aria-controls="article-sidenote"
          >
            Sidenote
          </button>
          <aside
            id="article-sidenote"
            className="sidenote small secondary"
            aria-label="Sidenote"
          >
            <Copy>{articleBody}</Copy>
          </aside>
        </div>
        <h2>Article body</h2>
        <p>
          <Copy>{articleBody}</Copy>
        </p>
        <pre className="code-block data" tabIndex={0} aria-label="Sample token">
          <code>{sampleToken()}</code>
        </pre>
        <p>
          <Copy>{articleBody}</Copy>
        </p>
        <p>
          <Copy>{articleBody}</Copy>
        </p>
        <p>
          <Copy>{articleBody}</Copy>{" "}
          <a
            className="inline-target"
            id="footnote-reference"
            href="#article-footnote"
            aria-label="Footnote 1"
          >
            1
          </a>
        </p>
        <aside
          id="article-footnote"
          className="footnote small secondary"
          aria-label="Footnote 1"
        >
          <Copy>{articleBody}</Copy>{" "}
          <a
            className="inline-target"
            href="#footnote-reference"
            aria-label="Back to footnote reference"
          >
            Back
          </a>
        </aside>
        <PlotFigure
          plot={plotFromSeed(article.slug, "end")}
          kind="end"
          title={article.title}
        />
        <nav className="article-next flow" aria-label="Next article">
          <h2>Next article</h2>
          <Link
            className="action-link article-link"
            href={entryPath("writing", next.slug)}
            prefetch={false}
          >
            <Copy>{next.title}</Copy>
          </Link>
        </nav>
      </div>
    </article>
  );
}
