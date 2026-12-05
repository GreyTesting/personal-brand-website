"use client";

import { useEffect, useRef, useState } from "react";

export function CopyResult({ value }: { value: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Couldn’t copy. Select the result and copy it manually.");
    }
    timer.current = setTimeout(() => setStatus(""), 2000);
  }

  return (
    <>
      <button type="button" className="text-button" onClick={copy}>
        {status === "Copied" ? status : "Copy result"}
      </button>
      <span
        className={status === "Copied" ? "sr-only" : undefined}
        role="status"
      >
        {status}
      </span>
    </>
  );
}
