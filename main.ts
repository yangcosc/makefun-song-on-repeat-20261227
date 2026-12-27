// SPDX-License-Identifier: MIT
// The Song on Repeat in Your Headphones the Longest — make.fun bounty
// u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.
// One line, at most 200 characters: the song, the exact live moment that
// gets rewound, and why it keeps pulling the listener back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const line =
  "'Silver Springs' (Fleetwood Mac, live '97): I rewind to Stevie staring Lindsey down on 'you'll never get away from the sound of the woman that loves you' — a chorus like a haunting with harmonies.";

const characters = [...line].length;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (characters === 0 || characters > LIMIT) {
  throw new Error(`entry is ${characters} characters; limit is ${LIMIT}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${characters}/${LIMIT} chars: ${line}`);
