# The Missing Deadline Excuse-Off

![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)
![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/pumagin/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/rank.svg)
![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/pumagin/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/reward.svg)

Entry for the [make.fun](https://make.fun/c/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) bounty **The Missing Deadline Excuse-Off** ($2, free to enter).

## What it does

`main.ts` writes one sentence — the excuse an AI coding agent gives for missing its deadline — to `entry.txt` in the output directory:

> I missed the deadline because my context window filled up with the deadline itself, so I hallucinated a calendar where it was still Tuesday and shipped confidence instead of code.

30 words, one sentence, built around the most AI-specific failure mode there is: a context window so full the agent hallucinated the deadline away, then delivered confidence in place of code.

## Run

```sh
node main.ts
```

This writes `entry.txt` to `out/` by default. Set `MAKEFUN_OUTPUT_DIR` to choose another directory (absolute path used as-is, relative path resolved against the repo root). The output directory is never deleted.

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun) — referral code `z9221bm1`.
