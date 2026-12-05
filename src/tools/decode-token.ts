import { tokenCopy, type TokenPart } from "./token-copy";

export const maxTokenBytes = 16 * 1024;

const decoder = new TextDecoder("utf-8", { fatal: true });

class TokenError extends Error {}

function isSegment(value: string) {
  return /^[A-Za-z0-9_-]+$/.test(value) && value.length % 4 !== 1;
}

function decodeObject(segment: string, part: TokenPart) {
  if (!isSegment(segment)) throw new TokenError(tokenCopy.segment(part));
  let parsed: unknown;
  try {
    const binary = atob(segment.replaceAll("-", "+").replaceAll("_", "/"));
    parsed = JSON.parse(
      decoder.decode(Uint8Array.from(binary, (char) => char.charCodeAt(0))),
    );
  } catch {
    throw new TokenError(tokenCopy.json(part));
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new TokenError(tokenCopy.json(part));
  }
  return parsed as Record<string, unknown>;
}

/**
 * Accept what people paste: an `Authorization` header value (`Bearer …`) and
 * tokens wrapped across lines by logs or terminals.
 */
export function normalizeToken(input: string) {
  return input
    .trim()
    .replace(/^bearer(?:\s+|$)/i, "")
    .replace(/\s+/g, "");
}

export function decodeToken(input: string) {
  if (input.length > maxTokenBytes) throw new Error(tokenCopy.tooLarge);

  const token = normalizeToken(input);
  if (!token)
    throw new Error(input.trim() ? tokenCopy.bearerOnly : tokenCopy.empty);
  const parts = token.split(".");
  if (parts.length === 5) throw new Error(tokenCopy.encrypted);
  if (parts.length !== 3) throw new Error(tokenCopy.parts(parts.length));

  const header = decodeObject(parts[0], "header");
  const claims = decodeObject(parts[1], "payload");
  const signature = parts[2];
  if (signature === "") {
    if (header.alg !== "none")
      throw new Error(
        tokenCopy.missingSignature(
          typeof header.alg === "string"
            ? header.alg
            : (JSON.stringify(header.alg) ?? "(missing)"),
        ),
      );
  } else if (!isSegment(signature)) {
    throw new Error(tokenCopy.segment("signature"));
  }
  return { header, claims };
}

export type DecodedToken = ReturnType<typeof decodeToken>;

export function tokenDate(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  const date = new Date(value * 1000);
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

export function readableDate(iso: string) {
  return iso.replace("T", " ").replace("Z", " UTC");
}

const minute = 60_000;
const day = 24 * 60 * minute;
const month = 30.44 * day;

function plural(count: number, unit: string) {
  return count + " " + unit + (count === 1 ? "" : "s");
}

/** The largest whole unit, rounded down (P01 brief §3.2). */
export function relativeTime(milliseconds: number) {
  if (milliseconds < minute) return tokenCopy.lessThanAMinute;
  if (milliseconds < 60 * minute)
    return plural(Math.floor(milliseconds / minute), "minute");
  if (milliseconds < day)
    return plural(Math.floor(milliseconds / (60 * minute)), "hour");
  if (milliseconds < 60 * day)
    return plural(Math.floor(milliseconds / day), "day");
  const months = Math.floor(milliseconds / month);
  if (months < 24) return plural(months, "month");
  return plural(Math.floor(months / 12), "year");
}

export type TokenNote = {
  key: "unsecured" | "expired" | "noExpiry" | "expiryUnreadable";
  label: string;
  text: string;
};

/**
 * What the token declares that a reader should notice, in display order.
 * Expiry is judged by the device clock at `now` (milliseconds) against the
 * token’s own `exp`. An empty list means no notes, never “looks fine”.
 */
export function tokenNotes({ header, claims }: DecodedToken, now: number) {
  const notes: TokenNote[] = [];
  if (typeof header.alg === "string" && header.alg.toLowerCase() === "none")
    notes.push({ key: "unsecured", ...tokenCopy.unsecured });
  if (!("exp" in claims)) {
    notes.push({ key: "noExpiry", ...tokenCopy.noExpiry });
  } else {
    const expires = tokenDate(claims.exp);
    if (!expires) {
      notes.push({ key: "expiryUnreadable", ...tokenCopy.expiryUnreadable });
    } else if (Date.parse(expires) < now) {
      notes.push({
        key: "expired",
        label: tokenCopy.expired.label,
        text: tokenCopy.expired.text(
          readableDate(expires.replace(/\.\d+Z$/, "Z")),
          relativeTime(now - Date.parse(expires)),
        ),
      });
    }
  }
  return notes;
}
