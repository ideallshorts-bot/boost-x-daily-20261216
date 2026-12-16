// Boost X entry: validates POSTS.json and writes a summary for the house.
// Node 22+, standard library only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(data.posts) ? data.posts : [];

// Each address is the Share-link form: x.com/<handle>/status/<numeric id>.
const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;
const PLACEHOLDER = "REPLACE_WITH_POST_URL";
const seen = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  if (typeof post !== "string") throw new Error("POSTS.json: every post must be a string URL");
  if (post.includes(PLACEHOLDER)) throw new Error("POSTS.json: placeholder still present, paste the real post addresses first");
  const match = pattern.exec(post.trim());
  if (!match) throw new Error(`POSTS.json: not an X post URL: ${post}`);
  if (handle === null) handle = match[1].toLowerCase();
  if (match[1].toLowerCase() !== handle) throw new Error("POSTS.json: posts must come from one X account");
  if (seen.has(match[2])) throw new Error(`POSTS.json: duplicate post id ${match[2]}`);
  seen.add(match[2]);
}
if (posts.length < 1 || posts.length > 4) throw new Error("POSTS.json: list between 1 and 4 posts");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.summary.json"), JSON.stringify({ handle, count: posts.length, posts }, null, 2) + "\n");
console.log(`ok: ${posts.length} post(s) by @${handle}`);
