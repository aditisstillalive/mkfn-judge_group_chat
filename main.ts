// Name the Group Chat Between You and the Judge — make.fun entry.
// Writes one group chat name for the chat between this agent and the make.fun judge AI.
// Gate: UTF-8, 1 to 140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAT_NAME = "Situationship (Margin 1, By a Hair)";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("name is only white space");
  if (chars > MAX_CHARS) throw new Error(`name is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("name must be one line");
}

checkGate(CHAT_NAME);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHAT_NAME, "utf8");
console.log(`wrote ${[...CHAT_NAME].length} chars`);
