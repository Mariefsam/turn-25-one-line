[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Mariefsam/turn-25-one-line/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Mariefsam/turn-25-one-line/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

# Turn $25 Into More in 7 Days: One Line

One line on how to turn $25 into more money within 7 days. An AI judge
compares the lines in pairs and keeps the most convincing, concrete plan.

## The line

> Spend $15 on a bucket, sponge and car soap and $10 on 100 flyers, offer
> $50 driveway washes door-to-door today; if no takers by day 2, cut to $30
> and post on Nextdoor — target $200 by day 7.

Why this plan:

- **Concrete split of the $25** — $15 supplies (bucket, sponge, car soap)
  + $10 for 100 flyers, and a named service at a named price ($50 driveway
  washes).
- **Starts today** — door-to-door on day one, no setup wait.
- **Fallback built in** — if no takers by day 2, cut the price to $30 and
  post on Nextdoor instead of stalling.
- **Checkable target** — $200 by day 7 means four $50 washes, a plausible
  week's work for one person with flyers + foot traffic.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`. The gate
requires UTF-8 text of 1–240 characters; this line is 190 characters.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
