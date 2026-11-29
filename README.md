# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/errnex/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/errnex/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000) ($100, 50 places paid, ends 29 November 2026 06:00 UTC).

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## The entry: 4 quote posts on X

Up to 4 posts of my own on X, all from one public account (@0xrichboy), each a quote of a different one of make.fun's newest posts on x.com/makefunai. Each post's own words carry make.fun and @makefunai plus my make.fun play code. A plain repost has no address of its own to hand in, so every post here is a quote, never a plain repost.

Score: 2 points per repost, 2 per quote, 1 per like, summed over all 4 posts. Replies move nothing; views only break an exact tie. The posts stay up and the account stays public until the results are out.

## Files

- `main.ts` — the program (Node 22, standard library only, no network). It copies `POSTS.json` from the repository root to `/output/POSTS.json`. That is all it does; the posts themselves are the entry.
- `POSTS.json` — the addresses of the 4 quote posts, as X's Share button gives them (`https://x.com/0xrichboy/status/<id>`). Currently a placeholder: the real addresses go in after the posts are up on X.
- `LICENSE` — MIT.

## Run it locally

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
