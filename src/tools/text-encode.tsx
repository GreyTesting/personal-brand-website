"use client";

import { useRef, useState, type FormEvent } from "react";

import { CopyResult } from "./copy-result";
import { encodeText, maxTextLength } from "./encode";

export default function TextEncode() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("text");
    if (typeof text !== "string") return;

    try {
      setResult(encodeText(text));
      setError("");
    } catch (cause) {
      if (!(cause instanceof RangeError)) throw cause;
      setResult("");
      setError(cause.message);
      input.current?.focus();
    }
  }

  return (
    <form onSubmit={onSubmit} className="tool-form flow" noValidate>
      <div>
        <label htmlFor="text">Text to encode</label>
        <p id="text-limit" className="secondary small">
          Enter up to {maxTextLength.toLocaleString("en")} characters.
        </p>
        <textarea
          ref={input}
          className="data tool-input"
          id="text"
          name="text"
          rows={4}
          required
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "text-limit text-error" : "text-limit"}
        />
        {error && (
          <p id="text-error" className="input-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <button type="submit" className="primary-button">
        Encode
      </button>
      <div>
        <label htmlFor="encoded-text">Base64 result</label>
        <textarea
          className="data tool-input"
          id="encoded-text"
          rows={4}
          readOnly
          value={result}
        />
        <p className="sr-only" role="status">
          {result ? "Base64 result ready." : ""}
        </p>
        {result && <CopyResult value={result} />}
      </div>
    </form>
  );
}
