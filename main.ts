// news-image-20261126 — "The Daily World", Thursday 26 November 2026.
// A program entry (Node 22, standard library only): it validates the
// front-page poster beside this file and copies it to /output/entry.png.
// The poster is a single newspaper front page for one day only —
// 26 November 2026 — masthead THE DAILY WORLD, dateline Thursday,
// 26 November 2026, lead headline "US PROPOSES NEW TARIFFS ON 14
// PARTNERS", with three dated columns below: Kyiv hit in an overnight
// barrage, a Cairo tanker fire that killed 31, and the Macy's
// Thanksgiving Day Parade postponed by a storm. No network, no clock,
// no randomness: the same input always produces the same output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

// PNG signature (8 bytes) + IHDR chunk: width and height are the two
// 4-byte big-endian words starting 16 bytes into the file.
function pngDimensions(buf: Buffer): { width: number; height: number } {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(signature)) {
    throw new Error('entry.png is not a PNG file');
  }
  if (buf.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('entry.png has no IHDR chunk');
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const source = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
const { width, height } = pngDimensions(bytes);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));
console.log(`entry.png ${width}x${height} (${bytes.length} bytes) -> ${join(outDir, 'entry.png')}`);
