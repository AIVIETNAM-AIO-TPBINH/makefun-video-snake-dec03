// Entry program for the make.fun video-on-X bounty "The agent builds a game
// from one prompt" (Node 22, standard library only, no network, no clock).
// The entry is the X post itself: the video shows one prompt becoming a 3D
// Snake game, posted natively on X with make.fun / @makefunai and the play
// code in its text. All this program has to do is hand the house the post's
// address: it copies POST.json from the repository root to /output, where
// the gate reads it and matches it against its own reading of the post.
// Nothing written here about the post is scored.
//
// Run it the way the grader does (from this directory):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success and leaves out/POST.json behind.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// POST.json is capped at 16,384 bytes by the competition, so refuse to hand
// the gate anything over that limit instead of failing silently downstream.
const POST_MAX_BYTES = 16384;
if (statSync(join(BOT_DIR, 'POST.json')).size > POST_MAX_BYTES) {
  console.error(`POST.json is over the 16,384-byte limit`);
  process.exit(1);
}

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// The gate reads POST.json and matches it against its own reading of the
// post, so hand it a URL it can actually match: a real x.com status URL.
const post = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as { url?: unknown };
if (typeof post.url !== 'string' || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(post.url)) {
  console.error(`POST.json must carry a real X post URL (https://x.com/<handle>/status/<id>), got: ${JSON.stringify(post.url)}`);
  process.exit(1);
}
