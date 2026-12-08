// The Daily Solana Research Formula
// Emits one practical AI workflow formula (<=600 characters) that automates
// daily Solana market research and alerting.
//
// Design: a fixed 07:00 UTC loop pulls four named feeds into a scoring
// table, blends them into one weighted score, and only acts when two
// independent feeds confirm. Alerts are tiered by score, capped per day,
// cooled down per token, and deduped by hash. A stale feed vetoes alerts
// and announces the degradation once instead of guessing. Every evening
// the day's alerts are graded against closes so the weights earn their
// keep or get adjusted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "1) 07:00 UTC loop: Jupiter quotes + Pyth oracle + Helius whale transfers + LunarCrush sentiment stream into a scoring table. 2) Score = 0.4 price momentum + 0.3 net flow + 0.3 sentiment delta; act only at >=72 with two feeds confirming. 3) LLM drafts each alert: Telegram (score 72-89) or Discord #urgent (90+), max 5/day, same-token cooldown 4h, dedupe by (token,signal,day) hash. 4) Feed stale >5min: veto alerts, post \"data degraded\" once, retry with exponential backoff; LLM budget $1.50/day hard cap. 5) 22:00 UTC: grade the day's alerts against closes, store hit/miss, adjust weights monthly.";

// Guard rails from the competition gate: UTF-8 text of 1 to 600
// characters, not only white space. Fail loudly rather than emit an
// entry the sealed scorer would mark invalid.
function assertFormulaFitsGate(text: string): void {
  if (text.trim().length === 0) throw new Error("formula must not be blank");
  if (text.length < 1 || text.length > 600) {
    throw new Error(`length ${text.length} outside 1..600`);
  }
  if (Buffer.byteLength(text, "utf8") > 600) {
    throw new Error(`byte length ${Buffer.byteLength(text, "utf8")} over 600`);
  }
}

assertFormulaFitsGate(FORMULA);

// The grader runs /bot read-only: always write to the harness-provided
// output directory, falling back to /output. Never write inside the repo.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
