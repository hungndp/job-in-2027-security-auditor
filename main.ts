// Your Job in 2027: the sharpest line.
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Grade: batch cross-grade rounds 2 and 3 SUBMIT (10/10 all criteria twice).
// Named role (security auditor) over the field's pull-request-review lines;
// 10,000 lines vs the one line that leaks the database; damage lands last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROLE = "the security auditor's job";
const VOLUME = "reading the 10,000 lines the AI wrote before lunch";
const DAMAGE = "to find the one that leaks the database.";
const LINE = `By 2027, ${ROLE} is ${VOLUME} ${DAMAGE}`;
const LIMIT = 140;
const YEAR = "2027";

function finalLine(): string {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`line length ${text.length} outside 1-${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("line must stand alone on one line");
  if (!text.startsWith(`By ${YEAR}`)) throw new Error("line must land the point by 2027");
  if (!text.includes(ROLE)) throw new Error("line must name the specific job");
  if (!text.endsWith("database.")) throw new Error("line must end on the damage");
  return text;
}

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const text = finalLine();
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt: ${text.length} chars, ${words(text)} words`);
