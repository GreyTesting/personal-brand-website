import { createHash } from "node:crypto";
import { lstat, readFile, readdir, readlink, realpath } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

import { expect, it } from "vitest";

import lock from "../../.agents/skills.lock.json";

async function filesUnder(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? filesUnder(path) : [path];
    }),
  );
  return files.flat();
}

it("keeps the vendored skills byte-identical to the lock and exposes only their approved links", async () => {
  const expected = [".agents/skills/README.md"];
  for (const { commit, files } of lock.sources) {
    expect(commit).toMatch(/^[a-f0-9]{40}$/);
    for (const { path, sha256 } of files) {
      expect(path).toMatch(/^\.agents\/skills\//);
      expect(path).not.toContain("..");
      expect((await lstat(path)).isFile(), path).toBe(true);
      expect(
        createHash("sha256")
          .update(await readFile(path))
          .digest("hex"),
        path,
      ).toBe(sha256);
      expected.push(path);
    }
  }

  expect((await filesUnder(".agents/skills")).sort()).toEqual(expected.sort());
  expect((await filesUnder(".claude/skills")).sort()).toEqual(
    Object.keys(lock.links).sort(),
  );

  for (const [path, target] of Object.entries(lock.links)) {
    const canonical = resolve(".agents/skills", path.split("/").at(-1)!);
    expect((await lstat(path)).isSymbolicLink(), path).toBe(true);
    expect(await readlink(path), path).toBe(target);
    expect(resolve(dirname(path), target), path).toBe(canonical);
    expect(await realpath(path), path).toBe(await realpath(canonical));
  }
});
