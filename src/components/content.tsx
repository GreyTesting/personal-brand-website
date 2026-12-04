import Link from "next/link";

import type { Entry, WrittenEntry } from "../content/catalog";
import { entryPath, pages } from "../lib/site";

export function Placeholder({ show }: { show: boolean }) {
  return show ? (
    <p className="placeholder-flag" data-placeholder="true">
      Placeholder
    </p>
  ) : null;
}

export function EntryList({
  entries,
  collection,
}: {
  entries: readonly Entry[];
  collection?: "projects" | "insights" | "tools";
}) {
  return (
    <ul role="list" className="entry-list">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <h2>
            {collection ? (
              <Link href={entryPath(collection, entry.slug)}>
                {entry.title}
              </Link>
            ) : (
              entry.title
            )}
          </h2>
          <Placeholder show={entry.placeholder} />
          <p>{entry.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export function WrittenContent({
  entry,
  collection,
}: {
  entry: WrittenEntry;
  collection: "projects" | "insights";
}) {
  return (
    <article className="entry-detail">
      <p>
        <Link href={pages[collection].href}>
          Back to {pages[collection].title}
        </Link>
      </p>
      <h1>{entry.title}</h1>
      <Placeholder show={entry.placeholder} />
      <p>{entry.summary}</p>
      {entry.body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}
