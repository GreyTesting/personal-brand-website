import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const root = resolve("out");
const hostConfig = new Set([join(root, "_headers"), join(root, "_redirects")]);
const headerRules = [];
for (const line of (await readFile(join(root, "_headers"), "utf8")).split(
  /\r?\n/,
)) {
  const value = line.trim();
  if (!value || value.startsWith("#")) continue;
  if (value === line) {
    headerRules.push({ pattern: value, headers: {} });
  } else {
    const colon = value.indexOf(":");
    const rule = headerRules.at(-1);
    if (!rule || colon < 1) throw new Error("Invalid _headers line: " + value);
    rule.headers[value.slice(0, colon)] = value.slice(colon + 1).trim();
  }
}

function headersFor(pathname) {
  const matching = headerRules.filter(({ pattern }) =>
    pattern.endsWith("*")
      ? pathname.startsWith(pattern.slice(0, -1))
      : pathname === pattern,
  );
  return Object.assign({}, ...matching.map((rule) => rule.headers));
}

const mime = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};
const port = Number(process.env.PORT ?? 3000);

function acceptsGzip(acceptEncoding = "") {
  const weights = new Map(
    acceptEncoding
      .toLowerCase()
      .split(",")
      .map((part) => {
        const [coding, weight] = part.trim().split(/\s*;\s*/, 2);
        const quality =
          weight === undefined ? 1 : Number(weight.replace(/^q\s*=\s*/, ""));
        return [coding, quality >= 0 && quality <= 1 ? quality : 0];
      }),
  );
  const gzip = weights.get("gzip") ?? weights.get("*") ?? 0;
  return gzip > 0 && gzip >= (weights.get("identity") ?? 0);
}

async function findFile(pathname) {
  const path = resolve(root, "." + pathname);
  if ((path !== root && !path.startsWith(root + sep)) || hostConfig.has(path))
    return;
  const info = await stat(path).catch(() => undefined);
  if (info?.isFile()) return path;
  if (info?.isDirectory()) {
    const index = join(path, "index.html");
    if ((await stat(index).catch(() => undefined))?.isFile()) return index;
  }
}

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { ...headersFor("/"), Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(request.url, "http://127.0.0.1").pathname,
    );
  } catch {
    response.writeHead(400, headersFor("/")).end();
    return;
  }

  try {
    const file = await findFile(pathname);
    const path = file ?? join(root, "404.html");
    const type = mime[extname(path)] ?? "application/octet-stream";
    const compressible =
      /^(?:text\/|application\/(?:json|xml)|image\/svg\+xml)/.test(type);
    const gzip =
      compressible && acceptsGzip(request.headers["accept-encoding"]);
    response.writeHead(file ? 200 : 404, {
      ...headersFor(file ? pathname : "/"),
      "Content-Type": type,
      ...(compressible ? { Vary: "Accept-Encoding" } : {}),
      ...(gzip ? { "Content-Encoding": "gzip" } : {}),
    });
    if (request.method === "HEAD") response.end();
    else if (gzip)
      await pipeline(createReadStream(path), createGzip(), response);
    else await pipeline(createReadStream(path), response);
  } catch (error) {
    if (error.code !== "ERR_STREAM_PREMATURE_CLOSE") {
      console.error(error);
      response.destroy();
    }
  }
}).listen(port, "127.0.0.1", () => {
  console.log("Static preview at http://127.0.0.1:" + port);
});
