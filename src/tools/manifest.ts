import type { Entry } from "../content/catalog";
import { tokenCopy } from "./token-copy";

type Tool = Entry & {
  category: string;
  status: "available" | "planned";
};

export const toolPrivacy =
  "Runs entirely in your browser. Nothing is sent or stored.";

export const tools = [
  {
    slug: "token-inspector",
    title: "Token inspector",
    summary: "Decode a JSON Web Token’s header and payload to read its claims.",
    limitations: [tokenCopy.notVerification, tokenCopy.noCredentials],
    category: "inspect",
    status: "available",
    placeholder: false,
  },
  {
    slug: "text-encode",
    title: "Text to Base64",
    summary:
      "[PLACEHOLDER: example tool] Encode UTF-8 text as Base64 in your browser.",
    limitations: ["Enter up to 4,096 characters."],
    category: "Text",
    status: "available",
    placeholder: true,
  },
  {
    slug: "text-hasher",
    title: "[PLACEHOLDER: Text hasher]",
    summary:
      "[PLACEHOLDER: Compute a SHA-256 digest of text using the browser’s Web Crypto API.]",
    category: "generate",
    status: "planned",
    placeholder: true,
  },
] as const satisfies readonly (Tool & { limitations?: readonly string[] })[];

export type AvailableTool = Extract<
  (typeof tools)[number],
  { status: "available" }
>;
