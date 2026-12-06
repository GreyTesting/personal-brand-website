import { readableDate, tokenDate, type DecodedToken } from "./decode-token";
import { TokenNotes } from "./token-notes";

function ReadableDate({ value }: { value: string }) {
  return (
    <time className="tabular" dateTime={value}>
      {readableDate(value)}
    </time>
  );
}

export function TokenOutput({
  result,
  at,
  deviceClock,
  prefix,
  heading: Heading = "h2",
  notesLast = false,
}: {
  result: DecodedToken;
  /** When the token was decoded, in milliseconds. */
  at: number;
  deviceClock?: boolean;
  prefix: string;
  heading?: "h2" | "h3";
  /** Home preview (N2): the decoded token leads and the notes follow it. */
  notesLast?: boolean;
}) {
  const notes = (
    <TokenNotes
      result={result}
      at={at}
      deviceClock={deviceClock}
      prefix={prefix}
      heading={Heading}
    />
  );
  const issued = tokenDate(result.claims.iat);
  const expires = tokenDate(result.claims.exp);
  return (
    <div className="token-output">
      {!notesLast && notes}
      <section aria-labelledby={prefix + "-header"}>
        <Heading id={prefix + "-header"}>Header</Heading>
        <pre
          className="code-block data"
          tabIndex={0}
          aria-label="Decoded header"
        >
          <code>{JSON.stringify(result.header, null, 2)}</code>
        </pre>
      </section>
      <section aria-labelledby={prefix + "-payload"}>
        <Heading id={prefix + "-payload"}>Payload</Heading>
        <pre
          className="code-block data"
          tabIndex={0}
          aria-label="Decoded payload"
        >
          <code>{JSON.stringify(result.claims, null, 2)}</code>
        </pre>
        {(issued || expires) && (
          <dl className="token-dates">
            {issued && (
              <div>
                <dt>Issued at</dt>
                <dd>
                  <ReadableDate value={issued} />
                </dd>
              </div>
            )}
            {expires && (
              <div>
                <dt>Expires</dt>
                <dd>
                  <ReadableDate value={expires} />
                </dd>
              </div>
            )}
          </dl>
        )}
      </section>
      {notesLast && notes}
    </div>
  );
}
