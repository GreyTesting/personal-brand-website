export const maxTextLength = 4096;

export function encodeText(text: string): string {
  if (text.length === 0 || text.length > maxTextLength) {
    throw new RangeError(
      "Enter between 1 and " + maxTextLength + " characters.",
    );
  }

  const bytes = new TextEncoder().encode(text);
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}
