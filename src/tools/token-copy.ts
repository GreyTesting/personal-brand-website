/**
 * Every user-facing string of the Token inspector, in one place, so a wording
 * change is a one-line edit.
 *
 * The standing lines and notes are P01’s wording, verbatim from
 * docs/brand/cycle-03-brief.md §3 (PR #13), confirmed by the owner for
 * publication (D-035). Text between backticks renders as code.
 *
 * The relative-time words (“less than a minute”, “3 years”) are in
 * relative-time.ts, so the Home page hydrates only that small module.
 *
 * The error messages are engineering wording: they say what is wrong and how
 * to fix it (DESIGN §9).
 */
export const tokenCopy = {
  // Standing lines above the input (§3.1). The privacy line comes first and
  // lives in the tool manifest, shared by every tool.
  notVerification:
    "Decoding is not verification. This tool reads what a token says; it doesn’t check the signature or tell you whether any system would accept it.",
  noCredentials:
    "Don’t paste production tokens or other credentials, even here. Use a test token or the sample.",

  // Notes in the result (§3.2), in display order.
  notesTitle: "Notes",
  unsecured: {
    label: "Unsecured.",
    text: 'The header declares `"alg": "none"`: no signature protects this token, so anyone who handles it can change its contents without detection.',
  },
  expired: {
    label: "Expired.",
    text: (date: string, relative: string) =>
      "Its `exp` claim is " +
      date +
      ", " +
      relative +
      " ago by this device’s clock.",
  },
  noExpiry: {
    label: "No expiry.",
    text: "The token declares no `exp` claim. That alone doesn’t make it invalid; the system that issued it decides how long it lasts.",
  },
  expiryUnreadable: {
    label: "Expiry unreadable.",
    text: "The `exp` claim isn’t a number of seconds, so its expiry can’t be read.",
  },

  // Status (polite live region)
  empty: "Paste a token to decode it.",
  decoded: "Decoded header and claims.",
  /** Names the notes in the status, for example "Notes: Unsecured, Expired." */
  notesStatus: (labels: string[]) =>
    "Notes: " +
    labels.map((label) => label.replace(/\.$/, "")).join(", ") +
    ".",

  // Errors: say what is wrong and how to fix it.
  tooLarge: "Enter a token up to 16 KB.",
  bearerOnly: "Paste the token that follows “Bearer”.",
  parts: (count: number) =>
    "That isn’t a valid token. A token has three parts separated by dots, and this has " +
    count +
    ".",
  encrypted:
    "This looks like an encrypted token (five parts). Its claims can’t be read without the key.",
  segment: (part: TokenPart) =>
    "That isn’t a valid token. The " +
    part +
    " part has characters that aren’t base64url. Check that the whole token was copied.",
  json: (part: TokenPart) =>
    "That isn’t a valid token. The " +
    part +
    " part doesn’t decode to a JSON object.",
  missingSignature: (alg: string) =>
    "That isn’t a valid token. The signature part is empty, but the header names alg " +
    alg +
    ".",
} as const;

export type TokenPart = "header" | "payload" | "signature";
