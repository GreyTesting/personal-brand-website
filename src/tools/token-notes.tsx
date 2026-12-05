"use client";

import { Fragment, useSyncExternalStore } from "react";

import { tokenNotes, type DecodedToken } from "./decode-token";
import { tokenCopy } from "./token-copy";

// The device clock when this page loaded. A static page renders with the
// build time, then reads the reader’s clock once it hydrates.
const loadedAt = Date.now();
const subscribe = () => () => {};

/** Renders `code` spans from text written with backticks. */
function WithCode({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 ? (
      <code key={index} className="data">
        {part}
      </code>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

export function TokenNotes({
  result,
  at,
  deviceClock = false,
  prefix,
  heading: Heading,
}: {
  result: DecodedToken;
  /** When the token was decoded, in milliseconds. */
  at: number;
  /** Re-read the time from the reader’s clock after hydration. */
  deviceClock?: boolean;
  prefix: string;
  heading: "h2" | "h3";
}) {
  const now = useSyncExternalStore(
    subscribe,
    () => (deviceClock ? loadedAt : at),
    () => at,
  );
  const notes = tokenNotes(result, now);
  if (!notes.length) return null;
  return (
    <section className="token-notes" aria-labelledby={prefix + "-notes"}>
      <Heading id={prefix + "-notes"}>{tokenCopy.notesTitle}</Heading>
      <ul role="list">
        {notes.map((note) => (
          <li key={note.key} data-note={note.key}>
            <strong className="token-note-label">{note.label}</strong>{" "}
            <WithCode text={note.text} />
          </li>
        ))}
      </ul>
    </section>
  );
}
