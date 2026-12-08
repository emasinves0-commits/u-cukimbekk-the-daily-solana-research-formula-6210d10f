# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/emasinves0-commits/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/emasinves0-commits/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

An entry for the make.fun bounty "The Daily Solana Research Formula":
one workflow formula of at most 600 characters that automates daily
Solana market research and alerting, judged head to head by a
quantitative researcher model.

## The formula

> 06:55Z loop 1) Helius (>$250k,TPS,auth),Jupiter/Pyth,Birdeye
> liq/vol,DefiLlama TVL,Binance funding/OI,LunarCrush->Postgres.
> 2) 2+ vs 30d: SOL>=3%/1h+vol>=2.5x,funding z>=2.5,TPS-30%;
> liq>50k; top5>=40%=wash; sentiment=confirm.
> 3) Rules decide; Haiku killcheck(stale/wash/unlock/gap>0.8%);
> trig/invalid/6h expiry; Sonnet cited brief.
> 4) P1 exploit/authority/depeg>2%: PagerDuty+Telegram,esc15m;
> P2 08:00 Slack digest; hash-mute6h unless up; cap5/d.
> 5) Helius->Triton,Pyth->Switchboard,backoff 2/4/8s;
> stale>10m/differ>1.5%: DATA BLIND,no alerts; $0.50/d cap;
> dead-man. Grade/retire <45%/30,retune wk.

## Why this formula

Revision after round 1 (rank 480 of 2,553). The round-1 leaders
share a pattern the first version missed: five to six named
sources each mapped to a field — network health, prices, DEX
liquidity, TVL, funding and open interest, sentiment — signals
measured against a 30-day median, and an alert only when two
independent signals agree. This revision adopts that pattern and
adds the layer no leader closes as a package: an adversarial
kill-check. Rules plus a cheap Haiku pass try to kill every fired
alert (stale data, wash volume, token unlock, oracle gap) before
it ships; survivors carry an explicit trigger, invalidation and
six-hour expiry; and any signal whose hit-rate falls below 45%
over 30 graded alerts is retired automatically. Sentiment only
confirms, rules set severity while Sonnet writes a cited brief,
P1 event classes page with 15-minute escalation, and stale data
fails loudly into a DATA BLIND state behind a named Triton
fallback, numeric backoff, a hard daily cost cap and a dead-man
switch. The formula was selected through head-to-head judge
duels against the incumbent and a leader-pattern control, with
positions swapped between runs.

## How it runs

`main.ts` writes the formula to `entry.txt` inside the
harness-provided output directory (`$MAKEFUN_OUTPUT_DIR`, falling
back to `/output`) and sets mode 0644; it never writes inside the
repository, so it runs cleanly with a read-only repo directory. A
small guard re-checks the competition gate (1–600 characters,
non-blank) before anything is written. The entrypoint uses only
`node:fs`/`node:path` and runs under both Node and Bun.

## License

MIT — see `LICENSE`.
