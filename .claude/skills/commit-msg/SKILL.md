---
description: Commits the staged changes with a lowercase message.
disable-model-invocation: true
allowed-tools: Bash(git diff *) Bash(git commit *)
disallowed-tools: Edit Write
---

## Staged diff

!`git diff --staged`

## Instructions

- If the diff is empty, say "nothing staged" and stop.
- Follow the commit rule in CLAUDE.md. Summary under 60 characters, up to 3 bullets stating only what the diff shows.
- Otherwise run one `git commit` command. Run nothing else: no add, push, amend or branch changes.
- No Co-Authored-By line.
- Reply with only the commit hash and summary line.
-
