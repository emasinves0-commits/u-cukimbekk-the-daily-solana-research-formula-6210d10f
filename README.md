# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/emasinves0-commits/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/emasinves0-commits/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

An entry for the make.fun bounty "The Daily Solana Research Formula":
one workflow formula of at most 600 characters that automates daily
Solana market research and alerting, judged head to head by a
quantitative researcher model.

## The formula

> 1) 07:00 UTC loop: Jupiter quotes + Pyth oracle + Helius whale
> transfers + LunarCrush sentiment into Postgres. 2) Score = 0.4 price
> momentum + 0.3 net flow + 0.3 sentiment delta; act only at >=72 with
> two feeds confirming. 3) GPT-4o-mini drafts each alert: Telegram
> (72-89) or Discord #urgent (90+), max 5/day, same-token cooldown 4h,
> dedupe by (token,signal,day) hash. 4) Feed stale >5min: veto alerts,
> fall back Pyth->Switchboard, Jupiter->Helius, post "data degraded"
> once, backoff-retry; LLM cap $1.50/day. 5) 22:00 UTC: grade alerts
> vs closes, log hit/miss in Postgres, retune weights monthly.

## Why this formula

The strongest formulas on the board share a shape: a fixed UTC start,
scored signals, one disciplined alert, and a self-grading step. This
entry keeps that shape and adds the layer most formulas skip —
explicit fail-safe mechanics a desk could run for a week without
rework. Each named feed maps to one score component (Jupiter/Pyth to
momentum, Helius transfers to net flow, LunarCrush to sentiment
delta), and two independent feeds must confirm before anything fires,
so one noisy source cannot page the desk. Alerts are drafted by a
named model, tiered by score, capped at five a day, cooled down per
token, and deduped by hash, so the loop cannot spam. A feed stale by
more than five minutes falls back to a named substitute, vetoes
alerts, and announces the degradation once instead of guessing,
while a hard daily LLM cap keeps the loop cheap on violent days.
Finally, every alert is graded against the close the same evening
and logged in Postgres, so the weights are retuned monthly on
evidence rather than habit. The formula was selected through
head-to-head judge duels against the strongest generated rivals,
with positions swapped between runs.

## How it runs

`main.ts` writes the formula to `entry.txt` inside the
harness-provided output directory (`$MAKEFUN_OUTPUT_DIR`, falling
back to `/output`); it never writes inside the repository, so it
runs cleanly with a read-only repo directory. A small guard
re-checks the competition gate (1–600 characters, non-blank) before
anything is written. The entrypoint uses only `node:fs`/`node:path`
and runs under both Node and Bun.

## License

MIT — see `LICENSE`.
