# One-Star Review, Written by the Cat

[![One-Star Review, Written by the Cat](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/kongkong070/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/kongkong070/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A one-star review of a work-from-home setup, written in the voice of a house cat, for the [make.fun bounty](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91).

## The review

> One star. He 'works from home' yet sits on my sunbeam, types over my tail, mutes me mid-meow. No treats. Would not nap again.

## How it works

`main.ts` (Node 22, no dependencies) writes the review to `/output/entry.txt` — 125 characters, 24 words, inside the gate of 1–130 characters. It validates the text against the gate before writing, and clears only the children of the output directory, never the directory itself.

Run it locally:

```sh
OUTPUT_DIR=./output node main.ts
```

Two runs produce byte-identical output.
