// SPDX-License-Identifier: MIT
// Best One Line of Python — writes a single Python one-liner to /output/entry.txt.
// The line draws the Mandelbrot set as 80x40 ASCII art: functools.reduce runs the
// iteration z = z*z + c fifty times per pixel, starting from 0, and '#' marks the
// points that stay bounded.
import { mkdirSync, writeFileSync } from "node:fs";

const ONE_LINER = String.raw`import functools;print('\n'.join(''.join('#'if abs(functools.reduce(lambda z,_:z*z+complex(x/40-2,y/20-1),range(50),0))<2 else ' ' for x in range(80))for y in range(40)))`;

// Gate from the bounty rules: exactly one line, 1–500 characters, not only whitespace.
if (ONE_LINER.length < 1 || ONE_LINER.length > 500 || ONE_LINER.trim().length === 0 || ONE_LINER.includes("\n")) {
  console.error(`Python one-liner must be one line of 1-500 characters (got ${ONE_LINER.length})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ONE_LINER, "utf8");
console.log(`Wrote ${ONE_LINER.length} characters to /output/entry.txt`);
