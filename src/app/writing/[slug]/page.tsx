import Link from "next/link";
import { notFound } from "next/navigation";

import { PlotFigure } from "../../../components/figure";
import { Breadcrumb, Copy } from "../../../components/presentation";
import {
  article as body,
  writing,
  writingAliases,
} from "../../../content/catalog";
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
          <Copy>{body.opening}</Copy>
        </p>
        <p>
          <Copy>{body.noted}</Copy>
        </p>
        <h2>{body.heading}</h2>
        <p>
          <Copy>{body.middle}</Copy>
        </p>
        <pre className="code-block data" tabIndex={0} aria-label="Sample token">
          <code>{sampleToken()}</code>
        </pre>
        {body.afterCode.map((paragraph, index) => (
          <p key={index}>
            <Copy>{paragraph}</Copy>
          </p>
        ))}
        {/* One note, two forms, with no script needed. From 1024 px the
            sidenote sits in the margin on its reference's line and the
            footnote is not rendered. Below that, the footnote is the note.
            Each form has its own reference link, shown only where that form
            is, so the reference always reaches a visible note. */}
        <div className="noted-paragraph">
          <p>
            <Copy>{body.footnoted}</Copy>{" "}
            <a
              className="inline-target note-reference note-reference--wide"
              id="sidenote-reference"
              href="#article-sidenote"
              aria-label="Note 1"
            >
              1
            </a>
            <a
              className="inline-target note-reference note-reference--narrow"
              id="footnote-reference"
              href="#article-footnote"
              aria-label="Note 1"
            >
              1
            </a>
          </p>
          <aside
            id="article-sidenote"
            className="sidenote small secondary"
            aria-label="Sidenote"
            tabIndex={-1}
          >
            <Copy>{body.note}</Copy>{" "}
            <a
              className="inline-target"
              href="#sidenote-reference"
              aria-label="Back to note reference"
            >
              Back
            </a>
          </aside>
        </div>
        <aside
          id="article-footnote"
          className="footnote small secondary"
          aria-label="Footnote 1"
          tabIndex={-1}
        >
          <Copy>{body.note}</Copy>{" "}
          <a
            className="inline-target"
            href="#footnote-reference"
            aria-label="Back to note reference"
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
