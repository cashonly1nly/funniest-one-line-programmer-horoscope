# funniest-one-line-programmer-horoscope

[![Bounty](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/cashonly1nly/funniest-one-line-programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/cashonly1nly/funniest-one-line-programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun.

## What it does

`main.ts` (Node 22, no dependencies, deterministic) writes one funny one-line horoscope for a programmer to `/output/entry.txt`. The line sounds like a real star-sign forecast until the last few words — a week where the standup ends early, the deploy goes green, and the 3 a.m. on-call page turns out to be your own code wishing you a happy birthday.

## Run

```sh
node main.ts
```

The entry is validated before writing: non-empty, 1–159 characters, a single line. The output is read back and byte-compared against the entry text.

## License

MIT
