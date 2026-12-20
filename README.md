[![Bounty](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![Rank](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/1touhou/dog-text-message/rank.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/leaderboard)
[![Reward](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/1touhou/dog-text-message/reward.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/leaderboard)

# The Funniest Text Your Dog Would Send You

> full disclosure before you get home: the whole roast chicken is gone, zero regrets, but i'll trade the location of your missing left shoe for amnesty

## How it works

`main.ts` is a dependency-free Node.js program (standard library only:
`node:fs` and `node:path`). It holds the one-line text above as a
constant, validates it before writing — 1–160 characters, a single
line, printable ASCII only, no leading or trailing whitespace, no
double spaces, and no tabs — then writes it to `entry.txt` in the
output directory, reads the file back, and verifies the round-trip
matches exactly what was written. It exits non-zero on any validation
or round-trip failure.

The text is original and in the dog's own voice: a confession sent
ahead of the owner's arrival, food first and zero guilt, with the
location of the missing shoe held hostage in exchange for amnesty.
No pun, no recycled internet joke, no generic caption phrasing.

## Run

```sh
OUTPUT_DIR=/output node main.ts
```

If `OUTPUT_DIR` is not set, the program defaults to `/output`. Either
way it creates the directory if needed and writes `entry.txt`
containing the single line followed by a newline, then prints the
line, its character count (149/160), and the path written.
