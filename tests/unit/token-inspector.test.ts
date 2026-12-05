import { expect, it } from "vitest";

import {
  decodeToken,
  maxTokenBytes,
  normalizeToken,
  readableDate,
  tokenDate,
  tokenNotes,
} from "../../src/tools/decode-token";
import { relativeTime } from "../../src/tools/relative-time";

function segment(text: string) {
  return Buffer.from(text).toString("base64url");
}

const unsignedHeader = segment('{"alg":"none","typ":"JWT"}');
const signedHeader = segment('{"alg":"HS256","typ":"JWT"}');
const claims = segment(
  '{"sub":"demo-user","name":"Exámple User","iat":1700000000,"exp":1700003600}',
);

it("decodes unsigned synthetic JWTs and reads numeric dates in UTC", () => {
  const result = decodeToken([unsignedHeader, claims, ""].join("."));
  expect(result.header).toEqual({ alg: "none", typ: "JWT" });
  expect(result.claims.name).toBe("Exámple User");
  expect(tokenDate(result.claims.iat)).toBe("2023-11-14T22:13:20.000Z");
  expect(tokenDate(result.claims.exp)).toBe("2023-11-14T23:13:20.000Z");
  expect(readableDate(tokenDate(result.claims.exp)!)).toBe(
    "2023-11-14 23:13:20 UTC",
  );
  expect(tokenDate("1700000000")).toBeUndefined();
  expect(tokenDate(1e100)).toBeUndefined();
});

it("accepts a well-formed signature segment without interpreting it", () => {
  expect(
    decodeToken([signedHeader, claims, segment("synthetic")].join(".")).header
      .alg,
  ).toBe("HS256");
});

it.each([
  ["two.parts", "three parts separated by dots, and this has 2."],
  [[unsignedHeader, claims, "extra", "parts"].join("."), "this has 4."],
  [["a", "b", "c", "d", "e"].join("."), "encrypted token (five parts)"],
  [[unsignedHeader, claims, "a"].join("."), "The signature part has"],
  [[unsignedHeader, claims, "YQ="].join("."), "The signature part has"],
  [["e$J", claims, ""].join("."), "The header part has characters"],
  [[unsignedHeader, segment("[]"), ""].join("."), "The payload part doesn’t"],
  [[unsignedHeader, segment("bad JSON"), ""].join("."), "payload part doesn’t"],
  [[unsignedHeader, "_w", ""].join("."), "The payload part doesn’t"],
  [[signedHeader, claims, ""].join("."), "header names alg HS256."],
  ["Bearer   ", "Paste the token that follows “Bearer”."],
])("names the cause of an invalid token (%s)", (text, message) => {
  expect(() => decodeToken(text)).toThrow(message);
});

it("accepts an Authorization header value and line-wrapped tokens", () => {
  const token = [signedHeader, claims, segment("synthetic")].join(".");
  const expected = decodeToken(token);
  for (const pasted of [
    "Bearer " + token,
    "bearer\t" + token,
    "  BEARER " + token + "\n",
    token.slice(0, 20) +
      "\n" +
      token.slice(20, 61) +
      "\r\n  " +
      token.slice(61),
    "Bearer " + token.replace(".", ".\n"),
  ])
    expect(decodeToken(pasted)).toEqual(expected);
  expect(normalizeToken("Bearer a.\nb .c")).toBe("a.b.c");
  expect(normalizeToken("bearerish.b.c")).toBe("bearerish.b.c");
});

const now = Date.parse("2026-12-05T12:00:00Z");
const nowSeconds = now / 1000;
function notesFor(header: object, payload: object) {
  return tokenNotes({ header: header as never, claims: payload as never }, now);
}

it.each([
  ["none", ["unsecured", "noExpiry"]],
  ["None", ["unsecured", "noExpiry"]],
  ["HS256", ["noExpiry"]],
])("flags alg %s only when it is none", (alg, keys) => {
  expect(notesFor({ alg }, {}).map((note) => note.key)).toEqual(keys);
});

it.each([
  [nowSeconds - 3600, ["expired"]],
  [nowSeconds + 3600, []],
  [undefined, ["noExpiry"]],
  ["abc", ["expiryUnreadable"]],
  [Infinity, ["expiryUnreadable"]],
])("reads exp %s against the device clock", (exp, keys) => {
  const payload = exp === undefined ? {} : { exp };
  expect(notesFor({ alg: "HS256" }, payload).map((note) => note.key)).toEqual(
    keys,
  );
});

it("treats an exp of 1e400 as unreadable, because it parses to Infinity", () => {
  const result = decodeToken(
    [signedHeader, segment('{"exp":1e400}'), segment("s")].join("."),
  );
  expect(tokenNotes(result, now).map((note) => note.key)).toEqual([
    "expiryUnreadable",
  ]);
});

it("words the sample token’s notes exactly as P01’s brief", () => {
  const notes = tokenNotes(
    decodeToken([unsignedHeader, claims, ""].join(".")),
    Date.parse("2026-12-05T12:00:00Z"),
  );
  expect(notes.map(({ label, text }) => label + " " + text)).toEqual([
    'Unsecured. The header declares `"alg": "none"`: no signature protects this token, so anyone who handles it can change its contents without detection.',
    "Expired. Its `exp` claim is 2023-11-14 23:13:20 UTC, 3 years ago by this device’s clock.",
  ]);
  expect(
    notesFor({ alg: "HS256" }, { exp: "abc" })[0].text +
      notesFor({ alg: "HS256" }, {})[0].text,
  ).toBe(
    "The `exp` claim isn’t a number of seconds, so its expiry can’t be read." +
      "The token declares no `exp` claim. That alone doesn’t make it invalid; the system that issued it decides how long it lasts.",
  );
});

it.each([
  [59_000, "less than a minute"],
  [60_000, "1 minute"],
  [3_599_000, "59 minutes"],
  [3_600_000, "1 hour"],
  [86_400_000, "1 day"],
  [59 * 86_400_000, "59 days"],
  [60 * 86_400_000, "1 month"],
  [Math.ceil(23 * 30.44 * 86_400_000), "23 months"],
  [Math.ceil(24 * 30.44 * 86_400_000), "2 years"],
])("states %d ms as %s", (milliseconds, text) => {
  expect(relativeTime(milliseconds)).toBe(text);
});

it("validates the 16 KB limit before decoding", () => {
  expect(() => decodeToken("x".repeat(maxTokenBytes + 1))).toThrow("16 KB");
});
