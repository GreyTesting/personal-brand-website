"use client";

import { useRef, useState, type FormEvent } from "react";

import { CopyResult } from "./copy-result";
import { decodeToken, tokenNotes } from "./decode-token";
import { sampleToken } from "./sample-token";
import { tokenCopy } from "./token-copy";
import { TokenOutput } from "./token-output";

const emptyMessage = tokenCopy.empty;

export default function TokenInspector() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{
    token: ReturnType<typeof decodeToken>;
    at: number;
  }>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState<string>(emptyMessage);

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
      const token = decodeToken(value);
      const at = Date.now();
      const notes = tokenNotes(token, at);
      setResult({ token, at });
      setError("");
      setMessage(
        notes.length
          ? tokenCopy.decoded +
              " " +
              tokenCopy.notesStatus(notes.map((note) => note.label))
          : tokenCopy.decoded,
      );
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
        {tokenCopy.tooLarge}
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
          <TokenOutput result={result.token} at={result.at} prefix="decoded" />
          <CopyResult
            value={JSON.stringify(
              { header: result.token.header, payload: result.token.claims },
              null,
              2,
            )}
          />
        </>
      )}
    </form>
  );
}
