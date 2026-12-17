---
title: Approvals
slug: approvals
group: Using SARVAS
icon: rules
aliases: review risk pr pull request plan diff merge
summary: Decide what SARVAS may implement and what it may send to GitHub.
status: published
updated: 2026-12-17
---

## Scope approval

Read the proposed plan before implementation. Check the affected files, expected behavior, risks and tests. A requester may approve their own low-risk plan. A medium-risk plan requires an engineer or administrator with push access to this repository. High-risk work may be declined before approval.

Reject the plan if the scope is wrong. A smaller, more explicit request is easier to review.

![Example plan for a Help link with a low risk rating and verification steps.](plan.png)

## Review diff

A diff shows the exact lines the change would add or remove. Read every file, including tests and configuration. Check for unrelated edits, sensitive values and unverified assumptions.

The requester or a qualified engineer can decide on the resulting diff. Approving it authorizes SARVAS to propose those changes in a pull request. A changed or stale proposal needs fresh review.

![Example diff adding a Help link, with checks and the button to open a pull request.](diff.png)

## GitHub review

Follow the pull request link. GitHub applies its own rules and required checks. SARVAS cannot approve or merge that PR. If an approval is blocked, check [permissions](/permissions) and [branch rules](/repository-rules).
