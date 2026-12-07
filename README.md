[![Competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/ovokai/solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/ovokai/solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

# The Daily Solana Research Formula

A practical AI workflow formula that automates daily Solana market research and alerting. `main.ts` (Node 22, stdlib only) writes the formula to `entry.txt`: a timed 06:00–06:20 UTC loop that ingests named price, on-chain, and sentiment feeds, scores each metric against its 30-day mean, fires alerts only on multi-source agreement with concrete thresholds, routes urgent signals to Telegram and routine ones to an email digest, and suppresses repeats with dedup keys, cooldowns, and quiet hours — with a fail-safe path for missing data.

Run: `node main.ts` (or set `MAKEFUN_OUTPUT_DIR` to choose the output directory).
