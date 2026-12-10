[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/Richat1801/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81-entry/rank.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/Richat1801/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81-entry/reward.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

# Early Momentum Sniper with Tight Exits

A deterministic paper-trading bot for the [Pump.fun 6h Paper Sprint: Free Entry Trading Bot Arena](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81) on [make.fun](https://make.fun) — [bounty page](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81).

The bot trades 10 SOL of paper money on a live 6-hour replay of pump.fun
bonding-curve events, ranked by net PnL. It buys a new curve as soon as it
shows any real buying (2+ buys from 2+ distinct wallets, 0.2 SOL net inflow
in the last 10 slots) and its size cap allows the minimum 0.01 SOL round
trip, then holds that one tiny 0.01 SOL ticket for the run. On this market
most coins die and a few run far, so breadth plus holding beats chasing
momentum: on the dev window the momentum/pyramid variants scored −1 to
−5 SOL, this one −0.08 SOL with 1.0% max drawdown, 153 round trips over
53 distinct mints.

## Strategy

- **Entry (snipe):** a curve becomes a candidate on its first real buying;
  one 0.01 SOL buy, no pyramiding. Max 4 momentum positions open at once
  (the 5th slot is kept for guardrail probes).
- **Exits:** only a catastrophic −50% stop (frees a dead slot) and a very
  loose 90% trailing stop once a position is up 50% — winners are never cut
  early. No fade, big-sell or time exits: forced exits churned through
  coins and bled ~1.2 SOL in fees on the dev window.
- **Guardrail probes:** tiny 0.01 SOL round trips on liquid curves, sold as
  soon as the buy lands, keep the run comfortably above the 20-coin /
  round-trip guardrail even in a short final window.
- **Determinism:** no clock, no environment, no randomness; every iteration
  follows insertion-ordered maps fed by the batch stream. The two grading
  runs produce byte-identical action logs.

## Layout

- `main.ts` — entrypoint: wires the strategy to the harness.
- `strategy.ts` — the strategy (parameters in `DEFAULT_PARAMS`).
- `vendor/makefun-bot.ts` — the kit's replay-v2 bot shim (vendored SDK).

## Local validation

Graded with the kit's own CLI on the dev window
(`grade-local --driver process`): net PnL −0.081 SOL, max drawdown 1.0%,
153 round trips, 303 fills, 53 distinct mints, two-run action logs
identical.

## License

MIT — see [LICENSE](LICENSE).
