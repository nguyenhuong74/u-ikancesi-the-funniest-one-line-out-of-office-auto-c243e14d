[![make.fun](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d) [![rank](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/nguyenhuong74/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/rank.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d) [![reward](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/nguyenhuong74/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/reward.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)

# Panic at a More Convenient Time

An entry for the make.fun bounty "The Funniest One-Line Out-of-Office Auto-Reply": a tiny Node program that writes one out-of-office auto-reply line to `entry.txt`.

> Out of office until Monday. If it's urgent, please resend in ALL CAPS so future me can panic about it at a more convenient time.

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ooo-test node main.ts
cat /tmp/ooo-test/entry.txt
```

The program validates the line before writing: it must be a single line, non-blank, and at most 200 characters.
