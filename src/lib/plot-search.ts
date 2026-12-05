type Random = () => number;

export const plotSearchLimits = { attempts: 400, suffixes: 8 } as const;

function seededRandom(seed: string) {
  // FNV-1a over UTF-16 code units seeds a Mulberry32 stream.
  let state = 2166136261;
  for (let index = 0; index < seed.length; index++) {
    state = Math.imul(state ^ seed.charCodeAt(index), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function findValidPlot<T>(
  seed: string,
  kind: string,
  tryRoute: (random: Random) => T | null,
): { effectiveSeed: string; attempt: number; value: T } {
  for (let suffix = 0; suffix <= plotSearchLimits.suffixes; suffix++) {
    const effectiveSeed = suffix === 0 ? seed : seed + "~" + suffix;
    const random = seededRandom(effectiveSeed);
    for (let attempt = 0; attempt < plotSearchLimits.attempts; attempt++) {
      const value = tryRoute(random);
      if (value !== null) return { effectiveSeed, attempt: attempt + 1, value };
    }
  }

  throw new Error(
    "No valid " + kind + " plot for seed " + JSON.stringify(seed) + ".",
  );
}
