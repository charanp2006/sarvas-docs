---
title: Request a change
slug: build
group: Using SARVAS
icon: pr
aliases: build change request task implementation sandbox budget
summary: Describe a change, agree on its scope and inspect the result before a pull request opens.
status: published
updated: 2026-12-17
---

## Write the request

Open **Request a change** in a repository with Build enabled. State the location, intended behavior and what should stay the same. Give an observable acceptance criterion.

```text
Add a Help link below the sign-in button. Link it to the existing support page. Keep the sign-in action unchanged. Verify the link works with a keyboard.
```

The current preflight checks the request and acceptance criteria against a combined estimate of 600 tokens. If it asks for more detail, name a specific action and target. If it asks for less, remove background information or split the work.

## Review the plan

Open **Tasks** and read the proposed files and checks. Answer any clarification questions. A follow-up can start a new task. Reject unexpected scope or ask the [appropriate reviewer](/permissions) to decide.

## Inspect the implementation

Once the plan is approved, SARVAS works in a sandbox. Read the checks and the exact added and removed lines. Confirm the Help link points to the intended page and sign-in behavior is unchanged. A passing check covers only what the project actually runs.

## Open the pull request

Approve the diff only if you are satisfied. Follow the new pull request link and ask a teammate to review it on GitHub. If the task stops, check [Build failures](/troubleshooting#build-failures) before retrying.
