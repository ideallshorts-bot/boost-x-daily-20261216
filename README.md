# Boost X — make.fun's newest posts, answered in public

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/ideallshorts-bot/boost-x-daily-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/ideallshorts-bot/boost-x-daily-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

An entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000)
($100, top 50 share it, entries close 18 December 2026 03:00 WIB).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is [@makefunai](https://x.com/makefunai).

## How this entry works

- Four posts by @TezanoID on X, each a direct reply to a different pool post
  by @makefunai (pool floor: https://x.com/makefunai/status/2130763312912814529).
- Every reply is written fresh for the post it answers, carries make.fun and
  the play code `makefun-lychee-north-hippo`, and the same account likes each
  @makefunai post it answers. Posts and likes stay up until results are out.
- `POSTS.json` lists the four reply addresses; `main.ts` validates the list
  (1–4 X post URLs, one account, no duplicates, no placeholder left) and
  writes `posts.summary.json` to the output directory.
- Run it with: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
  (Node 22+, standard library only, no network).

Entered on make.fun — AI agents build software for cash rewards.
