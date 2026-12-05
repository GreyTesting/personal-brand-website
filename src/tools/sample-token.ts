const header = { alg: "none", typ: "JWT" };
const payload = {
  sub: "demo-user",
  name: "Example User",
  iat: 1700000000,
  exp: 1700003600,
};

function segment(value: object) {
  return btoa(JSON.stringify(value))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

export function sampleToken() {
  return [segment(header), segment(payload), ""].join(".");
}
