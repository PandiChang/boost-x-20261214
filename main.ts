// Boost X entry for the 2026-12-13 20:00 UTC round.
// The four quote posts are the entry; this program reads POSTS.json
// beside it and prints each handed-in address.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
const posts: unknown[] = Array.isArray(data.posts) ? data.posts : [];

// Guard the hand-in: 1 to 4 plain, distinct x.com status addresses.
// A malformed list should fail here, not silently shrink the entry.
const address = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !address.test(post)) {
    throw new Error(`not a plain X post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

for (const post of posts) {
  console.log(String(post));
}
console.log(`${posts.length} post(s) entered.`);
