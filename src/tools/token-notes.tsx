import { Fragment } from "react";

import { tokenNotes, type DecodedToken } from "./decode-token";
import { RelativeAgo } from "./relative-ago";
import { relativeTime } from "./relative-time";
import { tokenCopy } from "./token-copy";

/** Renders `code` spans from text written with backticks. */
function WithCode({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 ? (
      <code key={index} className="data">
        {/* Code never breaks inside a value such as "alg": "none". */}
        {part.replaceAll(" ", "\u00a0")}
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
  /** Re-read the relative time from the reader’s clock after hydration. */
  deviceClock?: boolean;
  prefix: string;
  heading: "h2" | "h3";
}) {
  const notes = tokenNotes(result, at);
  if (!notes.length) return null;
  return (
    <section className="token-notes" aria-labelledby={prefix + "-notes"}>
      <Heading id={prefix + "-notes"}>{tokenCopy.notesTitle}</Heading>
      <ul role="list">
        {notes.map(({ key, label, text, expiresAt }) => {
          // Only the relative time depends on the reader's clock.
          const [before, after] =
            expiresAt === undefined
              ? [text]
              : text.split(relativeTime(at - expiresAt));
          return (
            <li key={key} data-note={key}>
              <strong className="token-note-label">{label}</strong>{" "}
              <WithCode text={before} />
              {expiresAt !== undefined && (
                <>
                  <RelativeAgo
                    expiresAt={expiresAt}
                    at={at}
                    deviceClock={deviceClock}
                  />
                  <WithCode text={after} />
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
