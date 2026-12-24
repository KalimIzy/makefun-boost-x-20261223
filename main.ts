// Boost X entry validator for make.fun bounty boost-x-daily-20261223-2000.
// Node 22.18+, standard library only, no network.
// Reads POSTS.json next to this file, validates up to 4 public X post
// addresses from one account, and copies the validated list to the output
// directory (/output when writable, else ./output, else $OUTPUT_DIR).
import { readFileSync, writeFileSync, mkdirSync, accessSync, constants } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('expected an object like {"posts": ["https://x.com/<account>/status/<id>", ...]}');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) fail('"posts" must be an array');
if (posts.length > 4) fail(`at most 4 posts allowed, got ${posts.length}`);

const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})$/;
const seen = new Set<string>();
let account: string | null = null;
const normalized: string[] = [];

for (const entry of posts) {
  if (typeof entry !== "string") fail("every post address must be a string");
  const match = pattern.exec(entry.trim());
  if (!match) fail(`not an X post address: ${entry}`);
  const [, , handle, id] = match;
  const lower = handle.toLowerCase();
  if (lower !== "kamil278071") fail(`this entry's posts must come from @kamil278071, saw @${lower}`);
  if (account === null) account = lower;
  if (lower !== account) fail(`all posts must come from one account, saw @${account} and @${lower}`);
  if (seen.has(id)) fail(`duplicate post id ${id}`);
  seen.add(id);
  normalized.push(`https://x.com/${handle}/status/${id}`);
}

if (normalized.length === 0) {
  console.log("POSTS.json is a placeholder: no post addresses yet.");
} else {
  console.log(`Validated ${normalized.length} post(s) from @${account}:`);
  for (const url of normalized) console.log(`  ${url}`);
}

let outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  accessSync(outDir, constants.W_OK);
} catch {
  outDir = join(here, "output");
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(join(outDir, "posts.json"), JSON.stringify({ posts: normalized }, null, 2) + "\n");
console.log(`Wrote ${join(outDir, "posts.json")}`);
