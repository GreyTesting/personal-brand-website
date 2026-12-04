"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { encodeText, maxTextLength } from "./encode";

export default function TextEncode() {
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
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div>
        <label htmlFor="text">Text to encode</label>
        <p id="text-limit">
          Enter up to {maxTextLength.toLocaleString("en")} characters.
        </p>
        <textarea
          id="text"
          name="text"
          rows={4}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "text-limit text-error" : "text-limit"}
        />
        {error && (
          <p id="text-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <button type="submit">Encode</button>
      <div>
        <label htmlFor="encoded-text">Base64 result</label>
        <textarea id="encoded-text" rows={4} readOnly value={result} />
        <p role="status">{result ? "Base64 result ready." : ""}</p>
      </div>
    </form>
  );
}
