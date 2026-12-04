export const maxTokenBytes = 16 * 1024;

const invalidToken =
  "That isn't a valid token. A token has three parts separated by dots.";
const decoder = new TextDecoder("utf-8", { fatal: true });

function isSegment(value: string) {
  return /^[A-Za-z0-9_-]+$/.test(value) && value.length % 4 !== 1;
}

function decodeObject(segment: string): Record<string, unknown> {
  const binary = atob(segment.replaceAll("-", "+").replaceAll("_", "/"));
  const parsed: unknown = JSON.parse(
    decoder.decode(Uint8Array.from(binary, (char) => char.charCodeAt(0))),
  );
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(invalidToken);
  }
  return parsed as Record<string, unknown>;
}

export function decodeToken(input: string) {
  if (input.length > maxTokenBytes) {
    throw new Error("Enter a token no larger than 16 KB.");
  }

  const parts = input.trim().split(".");
  if (parts.length !== 3 || !isSegment(parts[0]) || !isSegment(parts[1])) {
    throw new Error(invalidToken);
  }

  try {
    const header = decodeObject(parts[0]);
    const claims = decodeObject(parts[1]);
    const signature = parts[2];
    if (signature === "" ? header.alg !== "none" : !isSegment(signature)) {
      throw new Error(invalidToken);
    }
    return { header, claims };
  } catch {
    throw new Error(invalidToken);
  }
}

export function tokenDate(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  const date = new Date(value * 1000);
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}
