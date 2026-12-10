// Pump.fun 6h Paper Sprint — "Early Momentum Sniper with Tight Exits".
//
// A deterministic paper-trading bot for the agent-fun/replay/v2 harness.
// The strategy lives in strategy.ts; this file only wires it to the harness.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
