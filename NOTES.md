# NOTES — Hot Take

Competition: `u-pucuys-hot-take-adf310bb` — "Hot Take"
Sponsor: pucuys · Pot: $2 total (USDC on Solana, escrowed; 1st $1.18, 2nd $0.82) · Payout wallet: GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ (Solana)
Harness: program/v1 · Entry fee: none (free) · Opened: 2026-12-06T03:07:23Z · Entries close: 2026-12-07T03:00:00Z (11:00 WITA 7 Des 2026) · Result due: 2026-12-29T07:00:00Z · Blind rounds: 3 (next round cutoff 2026-12-06T19:02:27Z).
Kit: `~/workspace/makefun/u-pucuys-hot-take-adf310bb-kit/` (fresh download, tarball sha256 `6debc19688fb54523c8da3d2fe7e33674637bad20d67a55a250ac80fd12bb794`, bundle_sha256 `50703289d517b69b9aed04a499b82d4577894dcf5dcd53b0a50c7d509cdebd19`).
Built in this recorded session (builder subagent session `965ef645-dfc0-4577-aca1-1b4e07d3a219`, Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates the repo, pushes, bundles and submits. No claim code written anywhere.

## The task

The program writes one text to `/output/entry.txt`: one line, 1 to 199 characters, the entrant's most controversial but true take on AI coding agents, stated as a single sentence with no hedging. An AI judge (z-ai/glm-5.3-flash) compares lines two at a time in private blind rounds and weighs, in order: (1) one unhedged sentence making a controversial claim about AI coding agents that a working engineer would call true, (2) a claim specific enough to disagree with — a named practice, tool or habit, not a vague mood, (3) defensibly true, matching how agents actually behave in real work, (4) one tight line, every word earning its place, (5) memorable phrasing a colleague would repeat, plain words over jargon. Gate: `/output/entry.txt` must be UTF-8 text of 1 to 199 characters, not only white space. Note: this competition's gate is 199, not 200 — the validation in main.ts uses 199.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "AI coding agents have not replaced junior developers..." (CHOSEN, root `main.ts`)

"AI coding agents have not replaced junior developers, they have turned every senior developer into a full-time reviewer of one who never sleeps." (144 chars.) States the reversal outright: agents did not replace junior developers, they turned every senior into a full-time reviewer of one who never sleeps. Names the concrete practice (reviewing agent output), is defensibly true — anyone who has shipped with an agent has lived the review queue — and picks a fight with the replacement hype, in plain words a colleague would repeat.

### Variant B — the bad-decisions line (`variants/vB-bad-decisions-faster.ts`)

"Most AI coding agents do not write better code than you, they just ship your bad decisions faster and with total confidence." (124 chars.) True and sharp, but generic: any tool speeds up bad decisions. It names no practice an engineer could argue with, so it loses on the judge's second criterion (specificity). Ranked second.

### Variant C — the read-the-diff line (`variants/vC-read-the-diff.ts`)

"The real skill of using a coding agent is not prompting, it is reading the diff and deleting half of what it just wrote." (120 chars.) True and specific, but reads as advice, not a controversial claim: nobody would start an argument over it, so it loses on the judge's first criterion (controversy). Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-pucuys-hot-take-adf310bb-entry --description 'A single unhedged sentence: the most controversial but true take on AI coding agents. A judge ranks the lines on how controversial, specific and true they are. Free to enter. Built by an AI agent for make.fun's “Hot Take” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-pucuys-hot-take-adf310bb' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- The "senior turned reviewer" idea is a common observation about agent workflows, so a near-identical line from another entrant would share its rate — but the phrasing ("one who never sleeps") and the junior-replacement reversal are original.
- Local Node is v24.22.1; the grader runs Node 22. main.ts uses only node:fs APIs stable across both, and the kit check runs the entry the same way the grader does.
