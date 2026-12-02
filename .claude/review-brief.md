# Review brief

Copy the block below into each reviewer's prompt. Fill every <...>. Launch all chosen reviewers in one message so they run at the same time, each with the same brief.

```text
You are reviewing a change in <repo path>. REVIEW ONLY: do not edit, create or delete files, do not write tests, do not run state-changing commands (no git commit, checkout, stash, reset; no installs; no builds; no migrations).

Goal of the change: <one or two sentences>
Ticket or spec: <path or link>
Diff: git diff <base>...HEAD plus uncommitted changes (git diff, git diff --cached)
Changed files relevant to you: <subset>

Focus only on your own lens. Every finding cites path:line. Return ONLY this format:
## <your-agent-name>
- [BLOCKER|MAJOR|MINOR] path:line | issue | why | suggested fix
VERDICT: approve | request-changes
If there is nothing in your lens, write "- No findings." and the verdict.
```

## Rules for the main session
- Ask for conclusions, not file dumps. Everything a reviewer returns lands in your context.
- Run `git status --porcelain` before and after the review. If a reviewer changed anything, revert it and report it.
- Verify before fixing: open every BLOCKER and MAJOR yourself and mark it confirmed, plausible or rejected, with a reason. Only confirmed findings get fixed, and only inside the approved scope.
- Write the merged report to tasks/review.md.
- Launch at most 3 or 4 reviewers per review (the code-review skill counts as one), chosen by the changed paths (see the roster in CLAUDE.md).
