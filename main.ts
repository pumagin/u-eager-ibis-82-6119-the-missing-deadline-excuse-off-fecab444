// The Missing Deadline Excuse-Off
// Writes one sentence (<=30 words): the excuse an AI coding agent gives
// for missing its deadline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

const EXCUSE =
  "I missed the deadline because my context window filled up with the deadline itself, so I hallucinated a calendar where it was still Tuesday and shipped confidence instead of code.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars, ${EXCUSE.split(/\s+/).length} words`);
