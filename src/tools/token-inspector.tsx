"use client";

import { useRef, useState, type FormEvent } from "react";

import { CopyResult } from "./copy-result";
import { decodeToken } from "./decode-token";
import { sampleToken } from "./sample-token";
import { TokenOutput } from "./token-output";

const emptyMessage = "Paste a token to decode it.";

export default function TokenInspector() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<ReturnType<typeof decodeToken>>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState(emptyMessage);

  function changeValue(value: string) {
    setValue(value);
    setResult(undefined);
    setError("");
    setMessage(value.trim() ? "" : emptyMessage);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim()) {
      setResult(undefined);
      setError("");
      setMessage(emptyMessage);
      input.current?.focus();
      return;
    }
    try {
      setResult(decodeToken(value));
      setError("");
      setMessage("Decoded header and claims.");
    } catch (cause) {
      if (!(cause instanceof Error)) throw cause;
      setResult(undefined);
      setError(cause.message);
      setMessage("");
      input.current?.focus();
    }
  }

  return (
    <form
      aria-label="Token inspector"
      className="tool-form"
      onSubmit={submit}
      noValidate
    >
      <div className="tool-label">
        <label htmlFor="token">Token</label>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            changeValue(sampleToken());
            input.current?.focus();
          }}
        >
          Use the sample token
        </button>
      </div>
      <p id="token-limit" className="small secondary">
        Enter a token up to 16 KB.
      </p>
      <textarea
        ref={input}
        className="data tool-input"
        id="token"
        name="token"
        rows={5}
        value={value}
        onChange={(event) => changeValue(event.target.value)}
        required
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "token-limit token-error" : "token-limit"}
      />
      {error && (
        <p id="token-error" className="input-error" role="alert">
          {error}
        </p>
      )}
      <button className="primary-button" type="submit">
        Decode token
      </button>
      <p
        className={result ? "sr-only" : "secondary tool-feedback"}
        data-token-status
        role="status"
      >
        {message}
      </p>
      {result && (
        <>
          <TokenOutput result={result} prefix="decoded" />
          <CopyResult
            value={JSON.stringify(
              { header: result.header, payload: result.claims },
              null,
              2,
            )}
          />
        </>
      )}
    </form>
  );
}
