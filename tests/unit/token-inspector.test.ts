import { expect, it } from "vitest";

import {
  decodeToken,
  maxTokenBytes,
  tokenDate,
} from "../../src/tools/decode-token";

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
  "",
  "two.parts",
  [unsignedHeader, claims, "extra", "parts"].join("."),
  [unsignedHeader, claims, "a"].join("."),
  [unsignedHeader, claims, "YQ="].join("."),
  [unsignedHeader, segment("[]"), ""].join("."),
  [unsignedHeader, segment("bad JSON"), ""].join("."),
  [unsignedHeader, "_w", ""].join("."),
  [signedHeader, claims, ""].join("."),
])("rejects invalid structure or data (%s)", (text) => {
  expect(() => decodeToken(text)).toThrow(
    "A token has three parts separated by dots.",
  );
});

it("validates the 16 KB limit before decoding", () => {
  expect(() => decodeToken("x".repeat(maxTokenBytes + 1))).toThrow("16 KB");
});
