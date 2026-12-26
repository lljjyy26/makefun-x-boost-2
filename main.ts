// Entry point for the make.fun boost bounty: publish POSTS.json to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const data = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
  if (!Array.isArray(data.posts) || data.posts.length > 4) {
    throw new Error("POSTS.json must contain a posts array with at most 4 entries");
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(error);
  process.exit(1);
}
