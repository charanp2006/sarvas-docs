---
title: Roles & permissions
slug: permissions
group: Using SARVAS
icon: rules
aliases: requester engineer administrator access rbac
summary: Understand who can see a task and who can approve a change.
status: published
updated: 2026-12-17
---

## Requester

An allowed user with repository access can ask questions and submit supported requests. You can view your own tasks, approve your own low-risk plan, reject your own plan and decide on your own diff.

## Engineer

An engineer also needs GitHub push access on the specific repository. With both permissions they can inspect other users’ tasks there, decide on medium-risk plans and review another user's proposed changes.

## Administrator

Administrators have engineer capabilities, subject to the same repository access requirement. They can also inspect the full audit log and use the [emergency pause](/security#pause-and-revoke).

## When a button is unavailable

Check the account, repository, task status and risk level. Ask the site operator to verify the configured role and the repository owner to verify push access. Neither a SARVAS role nor an in-app approval overrides [GitHub review rules](/repository-rules).
