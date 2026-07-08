<p align="center">
  <img src="assets/logo.svg" alt="testfrisk" width="96" height="96" />
</p>

<h1 align="center">testfrisk</h1>

<p align="center"><b>no new branch ships untested</b></p>

<p align="center">
  🇺🇸 English · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a>
</p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-34D399" />
  <img alt="skill" src="https://img.shields.io/badge/Claude%20Code-skill-34D399" />
  <img alt="harness" src="https://img.shields.io/badge/also-Codex%20·%20Cursor%20·%20Gemini%20·%20opencode-blue" />
  <img alt="install" src="https://img.shields.io/badge/install-one%20line-34D399" />
</p>

<p align="center">
  <img src="demo.gif" alt="testfrisk demo" width="760" />
</p>

testfrisk is a skill for Claude Code (also Codex, Cursor, Gemini CLI, opencode) that reads the
branches your diff just added and checks each one has a test driving execution into it, before
the agent says "done". Coverage % can't do this: a repo at 90% can have every line you added in
the untested 10% — the number is an average, the risk is the exact `if` you wrote ten minutes
ago. testfrisk is per-branch, not per-file, and it writes the missing test when the behavior is
clear.

## Before / After

**Without testfrisk** — the agent adds a guard clause, suite still green, ships it:

```ts
export function refund(amount: number) {
  if (amount < 0) throw new RangeError("amount must be >= 0"); // NEW branch
  return charge.reverse(amount);
}
// tests only ever call refund(50). The negative path is never driven.
```

**With testfrisk** — the same diff cannot finish while that branch is untested:

```
testfrisk — 1 new path in the diff
  ✗ HIGH  refund.ts:2   new throw on amount<0 — no test drives amount negative
                        → added a test: expect(() => refund(-5)).toThrow(RangeError)  [fixed]
1 new branch was shipping with zero tests reaching it.
```

## Real runs

Not a mockup. Actual testfrisk runs in Claude Code — see **[CASES.md](CASES.md)**: it caught a new negative-amount throw and a new switch case that no test reached, wrote the covering tests, and left a pure rename alone.

## Install

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/testfrisk/main/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/testfrisk/main/install.ps1 | iex
```

Finds every coding agent you have and installs the skill into each. ~10 seconds,
safe to re-run. `--project` also installs into the current repo's `.claude/`. No
key, no account, no dependency.

Manual: copy [`skill/SKILL.md`](skill/SKILL.md) into your agent's skills/rules dir
(Claude Code: `~/.claude/skills/testfrisk/SKILL.md`).

## Documentation

Full docs in **[docs/](docs/)** — [usage](docs/usage.md) · [reference](docs/checklist.md) ·
[install](docs/install.md) · [customizing](docs/customizing.md) · [FAQ](docs/faq.md) ·
[real runs](CASES.md) · [contributing](CONTRIBUTING.md).

## Works in

Claude Code (native skill), plus any agent that loads a rules/skill file — Codex,
Cursor, Gemini CLI, opencode, Aider, GitHub Copilot CLI.

## License

MIT.
