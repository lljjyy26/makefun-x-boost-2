[![make.fun](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/lljjyy26/makefun-x-boost-2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/lljjyy26/makefun-x-boost-2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme)

# makefun-x-boost-2

This repository is an entry for the make.fun boost bounty
`boost-x-daily-20261225-2000` (Boost make.fun's newest posts on X).

The four quote posts below were published from @YeeYLbl, each liking the
original post it quotes. `POSTS.json` lists the four quote-post URLs, and
`main.ts` copies it to the output directory for scoring.

## Posts

| Quote post | Code |
| --- | --- |
| https://x.com/YeeYLbl/status/2136636757429100642 | makefun-dust-tealeaf-vinyl |
| https://x.com/YeeYLbl/status/2136636898420642047 | makefun-drizzle-hammer-pigeon |
| https://x.com/YeeYLbl/status/2136637019858276788 | makefun-warbler-axle-nozzle |
| https://x.com/YeeYLbl/status/2136637145410662471 | makefun-conch-stork-portrait |

## Run

Requires Node.js 22 (standard library only, no dependencies).

```sh
node main.ts
```

By default `main.ts` copies `/bot/POSTS.json` to `/output/POSTS.json`.
Override either directory with environment variables:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates that `POSTS.json` contains a `posts` array with at
most 4 entries, and exits with status 1 on any error.
