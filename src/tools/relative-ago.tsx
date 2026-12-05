"use client";

import { useSyncExternalStore } from "react";

import { relativeTime } from "./relative-time";

// The device clock when this page loaded. A static page renders with the
// build time, then reads the reader’s clock once it hydrates.
const loadedAt = Date.now();
const subscribe = () => () => {};

/** How long ago `expiresAt` was, by this device’s clock. */
export function RelativeAgo({
  expiresAt,
  at,
  deviceClock = false,
}: {
  expiresAt: number;
  /** When the token was decoded, in milliseconds. */
  at: number;
  /** Re-read the time from the reader’s clock after hydration. */
  deviceClock?: boolean;
}) {
  const now = useSyncExternalStore(
    subscribe,
    () => (deviceClock ? loadedAt : at),
    () => at,
  );
  return relativeTime(Math.max(0, now - expiresAt));
}
