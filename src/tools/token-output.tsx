import { tokenDate, type decodeToken } from "./decode-token";

type Result = ReturnType<typeof decodeToken>;

function ReadableDate({ value }: { value: string }) {
  return (
    <time className="tabular" dateTime={value}>
      {value.replace("T", " ").replace("Z", " UTC")}
    </time>
  );
}

export function TokenOutput({
  result,
  prefix,
  heading: Heading = "h2",
}: {
  result: Result;
  prefix: string;
  heading?: "h2" | "h3";
}) {
  const issued = tokenDate(result.claims.iat);
  const expires = tokenDate(result.claims.exp);
  return (
    <div className="token-output">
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
    </div>
  );
}
