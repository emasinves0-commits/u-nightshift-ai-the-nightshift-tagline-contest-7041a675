import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

const ENTRY_TEXT =
  "Nightshift counts x402 agent payments on-chain: $215 a day, corrected down in daylight.";

function assertEntryShape(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length < 1 || text.length > 100)
    throw new Error(`entry length ${text.length} outside 1-100 characters`);
  if (text.split(/\s+/).filter(Boolean).length >= 15)
    throw new Error("entry is not under fifteen words");
  if (!text.includes("Nightshift") || !text.includes("x402"))
    throw new Error("entry must name Nightshift and x402");
  if (text.includes("\n")) throw new Error("entry must be one line");
}

function emitEntry(): void {
  assertEntryShape(ENTRY_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY_TEXT);
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY_TEXT)
    throw new Error("written entry differs from ENTRY_TEXT");
}

emitEntry();
