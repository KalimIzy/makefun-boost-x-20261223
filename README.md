# Boost X — make.fun daily, 23 Dec 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261223-2000/kamil278071/makefun-boost-x-20261223/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261223-2000/kamil278071/makefun-boost-x-20261223/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(https://make.fun/bounty/boost-x-daily-20261223-2000), closing
24 Dec 2026, 20:00 UTC.

Four public posts from one X account (@kamil278071), each quoting a
different recent @makefunai pool post, each in its own words carrying
make.fun / @makefunai and its own entrant play code, with a like from the
same account on each make.fun post answered. No bought, botted or
coordinated engagement.

The post addresses live in `POSTS.json` at the repository root.

## Run

```sh
node main.ts   # Node 22.18+; validates POSTS.json, no network, stdlib only
```

`main.ts` checks that `POSTS.json` names at most 4 distinct X post
addresses, all from one account, and writes the validated list to
`/output/posts.json` (or `./output/posts.json` when `/output` is not
writable; `$OUTPUT_DIR` overrides both).
