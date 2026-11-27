# makefun-news-image-20261126

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/c/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/satriax30-commits/makefun-news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/satriax30-commits/makefun-news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

**The Daily World — Thursday, 26 November 2026.** One newspaper front page for one day only: 26 November 2026, named in the dateline under the masthead so the day it sums up is unmistakable.

The front page carries four dated stories from that Thursday:

- **Lead:** the US proposes new tariffs on 14 trading partners (China capped at 20%).
- **Kyiv** — hit in an overnight barrage; residential districts damaged, air defences active for hours.
- **Cairo** — a tanker fire kills 31 and injures 21.
- **New York** — the 100th Macy's Thanksgiving Day Parade postponed by a storm, the first postponement in its 100 years.

## How it runs

Node 22, standard library only, no network, no clock, no randomness. `main.ts` validates `entry.png` (PNG, at most 1 MiB, at most 1024×1024) and copies it to `/output/entry.png`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice and the output is byte-identical.
