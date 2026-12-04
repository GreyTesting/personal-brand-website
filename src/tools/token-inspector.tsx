"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { decodeToken, tokenDate } from "./decode-token";

export default function TokenInspector() {
  const [result, setResult] = useState<ReturnType<typeof decodeToken>>();
  const [error, setError] = useState("");
  const issued = tokenDate(result?.claims.iat);
  const expires = tokenDate(result?.claims.exp);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = new FormData(event.currentTarget).get("token");
    if (typeof token !== "string") return;

    try {
      setResult(decodeToken(token));
      setError("");
    } catch (cause) {
      if (!(cause instanceof Error)) throw cause;
      setResult(undefined);
      setError(cause.message);
    }
  }

  return (
    <form
      aria-label="Token inspector"
      onSubmit={onSubmit}
      className="space-y-3"
      noValidate
    >
      <p>Runs entirely in your browser. Nothing is sent or stored.</p>
      <p>
        Decodes only. It does not verify signatures, so never trust a token just
        because it decodes.
      </p>
      <div>
        <label htmlFor="token">Token</label>
        <p id="token-limit">Enter a token up to 16 KB.</p>
        <textarea
          id="token"
          name="token"
          rows={4}
          required
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "token-limit token-error" : "token-limit"}
        />
        {error && (
          <p id="token-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <button type="submit">Decode token</button>
      <p role="status">{result ? "Decoded header and claims." : ""}</p>
      {result && (
        <div className="space-y-3">
          <section aria-labelledby="token-header">
            <h2 id="token-header">Header</h2>
            <pre className="whitespace-pre-wrap wrap-anywhere">
              {JSON.stringify(result.header, null, 2)}
            </pre>
          </section>
          <section aria-labelledby="token-claims">
            <h2 id="token-claims">Claims</h2>
            <pre className="whitespace-pre-wrap wrap-anywhere">
              {JSON.stringify(result.claims, null, 2)}
            </pre>
            {issued && (
              <p>
                Issued at <ReadableDate value={issued} />
              </p>
            )}
            {expires && (
              <p>
                Expires <ReadableDate value={expires} />
              </p>
            )}
          </section>
        </div>
      )}
    </form>
  );
}

function ReadableDate({ value }: { value: string }) {
  return (
    <time dateTime={value}>{value.replace("T", " ").replace("Z", " UTC")}</time>
  );
}
