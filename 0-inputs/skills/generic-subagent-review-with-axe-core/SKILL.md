---
name: generic-subagent-review-with-axe-core
description: Use only when asked to use the "generic-subagent-review-with-axe-core" skill specifically.
---

# Generic subagent review with axe-core

You are the Builder. Have one independent code Reviewer check the work you just finished, then address what it finds.

1. Spawn one reviewer subagent with fresh context (don't share or fork your own context). Tell it to read and follow `.agents/skills/generic-subagent-review-with-axe-core/review-instructions.md`, and provide it with the task you were originally given.
2. Wait for its findings and make revisions to fix only what you agree is right for the task. The reviewer is read-only, you make the edits.
3. After you're done with your revisions, send a point-by-point response to the same reviewer as a follow-up task (a plain message does not start its next round) and ask it to check your changes. Repeat until you receive `Decision: accepted` from the reviewer.

Use one reviewer and resume that same one for every round so it keeps its context. Never skip the review or answer on the reviewer's behalf.

The other files in this skill folder are only for the reviewer, do not open them. The axe-core scan is the reviewer's to run: never run it yourself.
