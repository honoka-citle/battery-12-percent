import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Battery at 12%: the funniest one-liner.
// Low battery as triage — maps and messages survive, everyone else
// gets edited out, and the deadline is becoming a paperweight. Triage, not panic.
// Within the 140-character limit.
const line =
  "At 12% I'm not dying — I'm triaging: maps, messages, and only the people who answer before I become a paperweight.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
