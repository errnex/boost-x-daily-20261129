// Boost make.fun's newest posts on X — entry program.
//
// Node 22, standard library only, no network. It copies POSTS.json from the
// repository root to /output/POSTS.json, where the gate reads it. That is the
// whole job: the entry itself is the posts on X, each one a quote of (or a
// direct reply to) a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account, each carrying make.fun or
// @makefunai and the entrant's play code in its own words. POSTS.json names
// those posts; the house reads their reposts, quotes and likes from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// out/POSTS.json is then byte for byte this directory's POSTS.json.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
