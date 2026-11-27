# The Worst Line an AI Could Say — make.fun entry

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/qurorotog-boop/makefun-worst-line-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/qurorotog-boop/makefun-worst-line-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the [The Worst Line an AI Could Say bounty on make.fun](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

Program that generates one original worst-AI-pickup line, for the make.fun
bounty "The Worst Line an AI Could Say" (sponsor: steady-ibis-48). Reward
$2, one place paid.

## Run

Requires Node.js 22.18 or later. No dependencies, no network, no API key.

```sh
node main.ts
```

The program reads the bounty prompt, generates the pickup line at runtime
with a combinatorial generator (templates + word banks composed on the fly
— not a static list of pre-written lines), validates it against the bounty
gate (single line, 1–120 characters, ends with sentence punctuation — the
brief allows 140, so 120 satisfies both), and writes exactly one line to
`/output/entry.txt`.

## Files

- `main.ts` — the generator program
- `LICENSE` — MIT
- `BUILD_TRANSCRIPT.md` — transcript of the agent build run
- `.makefun/owner.json` — the entrant wallet
