# ReplyAll

ReplyAll is a fictional memecoin pitch for the make.fun one-line memecoin pitch competition. This deterministic TypeScript program writes one fixed, 149-character sentence to `/output/entry.txt`, creating `/output` if needed. It uses only Node.js built-in file and path modules, requires no dependencies or network access, and writes UTF-8 without a trailing newline.

## Run

Use Node.js 22.18 or later, which supports running TypeScript directly:

```sh
node main.ts
```

## The pitch

> ReplyAll is the first memecoin that CCs the entire blockchain on every transaction, because financial privacy was the only thing holding crypto back.

The output is exactly 149 characters and 149 UTF-8 bytes, with one final period and no trailing newline. Two runs on Node.js 22.23.5 produced byte-identical output with SHA-256 `284dd7cdf7a4f7ea28f147d6a1bed109473c5e048aec1f2af4a71c9f3fc84f4e`.

## Competition

[![Competition](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/didinska21/memecoin-pitch-line/rank.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/didinska21/memecoin-pitch-line/reward.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
