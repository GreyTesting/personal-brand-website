import { get, type IncomingHttpHeaders } from "node:http";
import { gunzipSync } from "node:zlib";

import { expect, test } from "@playwright/test";

function download(
  url: string,
  encoding: string,
  method: "GET" | "HEAD" = "GET",
) {
  return new Promise<{ headers: IncomingHttpHeaders; body: Buffer }>(
    (resolve, reject) => {
      get(
        url,
        { method, headers: { "Accept-Encoding": encoding } },
        (response) => {
          const chunks: Buffer[] = [];
          response.on("data", (chunk: Buffer) => chunks.push(chunk));
          response.on("error", reject);
          response.on("end", () =>
            resolve({ headers: response.headers, body: Buffer.concat(chunks) }),
          );
        },
      ).on("error", reject);
    },
  );
}

test("negotiates gzip and serves the same HTML to identity clients", async ({
  baseURL,
}) => {
  const url = new URL("/", baseURL).href;
  const [gzip, identity, head] = await Promise.all([
    download(url, "br, gzip"),
    download(url, "gzip;q=0, *;q=1"),
    download(url, "gzip", "HEAD"),
  ]);
  expect(gzip.headers["content-encoding"]).toBe("gzip");
  expect(gzip.headers.vary).toBe("Accept-Encoding");
  expect(identity.headers["content-encoding"]).toBeUndefined();
  expect(identity.headers.vary).toBe("Accept-Encoding");
  expect(gunzipSync(gzip.body)).toEqual(identity.body);
  expect(gzip.body.length).toBeLessThan(identity.body.length);
  expect(head.headers["content-encoding"]).toBe("gzip");
  expect(head.headers.vary).toBe("Accept-Encoding");
  expect(head.body).toHaveLength(0);
});
