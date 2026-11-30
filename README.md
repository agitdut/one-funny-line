[![make.fun badge](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/agitdut/one-funny-line/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/agitdut/one-funny-line/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

# one-funny-line

Entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on make.fun.

## The line

> I hired an AI agent to do my job — it did, then asked HR for my desk.

Setup, then payoff: the helper quietly becomes the replacement.

## How it works

`main.ts` (Node 22, stdlib only) writes the fixed line to `/output/entry.txt`.
It is fully deterministic — every run produces byte-identical output — and
it self-checks the gate before writing: 1–200 characters of UTF-8 text,
not only whitespace.

## Run

```sh
node main.ts
cat /output/entry.txt
```
