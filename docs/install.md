# Install

## One line

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/testfrisk/main/install.sh | bash
# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/testfrisk/main/install.ps1 | iex
```

Idempotent — re-run to update. Needs `curl` or `wget` (macOS/Linux); no other deps.

## Where it installs

| Agent | Location |
|---|---|
| **Claude Code** (native skill) | `~/.claude/skills/testfrisk/SKILL.md` |
| Codex | `~/.codex/testfrisk/testfrisk.md` |
| Cursor | `~/.cursor/testfrisk/testfrisk.md` |
| Gemini CLI | `~/.gemini/testfrisk/testfrisk.md` |
| opencode / Aider / Copilot CLI | manual (paste into the rules file) |

## Global vs project

- **Global** (default) — home agent dirs; applies to every repo.
- **Project** — add `-- --project` (sh) / `-project` (ps1) to also install into
  `./.claude/skills/testfrisk/SKILL.md` so the skill travels with the repo.

## Manual

```bash
mkdir -p ~/.claude/skills/testfrisk
cp skill/SKILL.md ~/.claude/skills/testfrisk/SKILL.md
```

## Uninstall

```bash
rm -rf ~/.claude/skills/testfrisk ~/.codex/testfrisk ~/.cursor/testfrisk ~/.gemini/testfrisk
```
