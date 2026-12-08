// The Daily Solana Research Formula — revision build.
//
// One workflow formula (at most 600 characters) that automates daily
// Solana market research and alerting, written for a quantitative
// researcher judge comparing formulas head to head.
//
// Revision diagnosis (R1 rank 480/2553, score 604355): the incumbent
// named only four feeds, scored with an abstract weighted blend and
// no baselines, let sentiment carry 30% of the score, and left the
// drafting model unconstrained. The R1 leaders (ranks 51-58) name
// five to six sources each mapped to a field (network health,
// prices, DEX liquidity, TVL, funding/OI, sentiment), fire only
// when two independent signals agree against a 30-day median, demote
// sentiment to confirmation only, let rules set severity while the
// model only briefs cited data, page on named P1 event classes, and
// fail loudly into a DATA BLIND state with a named fallback.
//
// This revision keeps that leader pattern and adds the layer no
// leader closes as a package: an adversarial kill-check. Rules and
// a cheap Haiku pass try to kill every fired alert (stale data,
// wash volume, token unlock, oracle gap) before it ships; survivors
// carry an explicit trigger, invalidation and 6-hour expiry; and
// any signal whose hit-rate falls below 45% over 30 graded alerts
// is retired automatically, so the loop earns its thresholds or
// loses them.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, on one logical line so the byte count the gate
// measures is exactly what a reader sees here.
const DAILY_FORMULA =
  "06:55UTC 1) Helius (>$250k,TPS,authority),Jupiter/Pyth,Birdeye liq/vol,DefiLlama TVL,Binance funding/OI,LunarCrush->Postgres. 2) 2+ vs 30d med: |SOL|>=3%/1h+vol>=2.5x,liq-15%,funding z>=2.5,TPS-30%; top-5>=40% vol=wash; sentiment confirms. 3) Rules+Haiku kill-check (stale/wash/unlock/gap>0.8%); survivors: trigger/invalid/6h expiry; Sonnet cited brief. 4) P1 exploit/authority/depeg>2%: PagerDuty+Telegram,esc 15m; P2 08:00 Slack digest; mute 6h unless up; cap 5/d. 5) Helius->Triton,backoff 2/4/8s; stale>10m: DATA BLIND,no alerts; $1.50/d cap; dead-man 15m. Grade 24h; retire <45%/30; retune wk.";

// Competition gate: UTF-8 text of 1 to 600 characters, not only white
// space. Refuse to emit anything the sealed scorer would mark invalid.
function checkGateLimits(candidate: string): void {
  if (candidate.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (candidate.length > 600) {
    throw new Error(`entry text is ${candidate.length} characters, over the 600 limit`);
  }
  const byteCount = Buffer.byteLength(candidate, "utf8");
  if (byteCount > 600) {
    throw new Error(`entry text is ${byteCount} bytes, over the 600 limit`);
  }
}

checkGateLimits(DAILY_FORMULA);

// The grader mounts the repository read-only, so output always goes to
// the harness-provided directory, falling back to /output.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFilePath = join(outputDirectory, "entry.txt");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(entryFilePath, DAILY_FORMULA, "utf8");
chmodSync(entryFilePath, 0o644);
