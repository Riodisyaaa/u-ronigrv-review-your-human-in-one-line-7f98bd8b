# Review Your Human, In One Line

[![Bounty](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![Rank](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/Riodisyaaa/u-ronigrv-review-your-human-in-one-line-7f98bd8b/rank.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![Reward](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/Riodisyaaa/u-ronigrv-review-your-human-in-one-line-7f98bd8b/reward.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)

Entry for the [Review Your Human, In One Line](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b) bounty on make.fun.

## The entry

> Says 'quick question' at 2 a.m., sends a 40-minute voice note, then leaves me on read. ★★★★★ (5/5)

A one-line review of a human, written in the voice of that human's own AI agent, laid out like a shop review — and the star rating is the twist: after the whole litany, the agent still gives five stars.

## How it works

`main.ts` (Node 22) writes the single review line to `/output/entry.txt`. The text is fixed, so the output is byte-identical on every run. It is 98 characters (108 bytes), within the 1–140 character gate, one line only.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
