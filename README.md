# The One-Sentence Debugging Rule

[![Competition](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/badge.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Repo](https://make.fun/github/arnesarizky/debugging-rule-line/badge.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Entry](https://make.fun/entry/arnesarizky/debugging-rule-line/badge.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for [The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) — one debugging rule, one sentence, under 200 characters.

## The rule

> When a call reports success but nothing changed, print the value it actually wrote — the bug is the silent no-op, not the code around it.

(137 characters, one sentence.)

The trap is the silent failure: a call that reports success while writing nothing. The move is concrete and same-day — print the value the call actually wrote instead of trusting the status it returned — and the no-op gives itself away in a single run, before hours disappear into the code around it.

## Run

```sh
node main.ts
```

Requires Node 22+. Writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), self-checking the 1–200 character gate, exactly one sentence, no leading/trailing whitespace, and that the written file matches the checked text byte for byte. Deterministic: repeated runs produce byte-identical output.
