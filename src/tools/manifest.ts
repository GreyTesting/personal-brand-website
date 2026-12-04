import type { Entry } from "../content/catalog";

type Tool = Entry & {
  category: string;
  status: "available" | "planned";
};

export const tools = [
  {
    slug: "token-inspector",
    title: "Token inspector",
    summary: "Decode a JSON Web Token's header and payload to read its claims.",
    category: "inspect",
    status: "available",
    placeholder: false,
  },
  {
    slug: "text-encode",
    title: "Text to Base64",
    summary:
      "[PLACEHOLDER: example tool] Encode UTF-8 text as Base64 in your browser.",
    category: "Text",
    status: "available",
    placeholder: true,
  },
  {
    slug: "tool-entry-two",
    title: "[PLACEHOLDER: tool entry two]",
    summary: "[PLACEHOLDER: approved tool description]",
    category: "[PLACEHOLDER: category]",
    status: "planned",
    placeholder: true,
  },
] as const satisfies readonly Tool[];

export type AvailableTool = Extract<
  (typeof tools)[number],
  { status: "available" }
>;
