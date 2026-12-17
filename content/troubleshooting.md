---
title: Troubleshooting
slug: troubleshooting
group: Resources
icon: help
aliases: error failed missing repo login blocked support stuck
summary: Find the last successful step, then check the next requirement before trying again.
status: published
updated: 2026-12-17
---

## Sign-in and missing repositories

If sign-in returns to the homepage, confirm the account is allowed and the callback matches the application origin. If a project is missing, verify your GitHub access and the [App installation](/connect-github#missing-repository). Refresh the dashboard after permissions change.

## Review rules

If the branch lacks an active review requirement, follow [Repository rules](/repository-rules). If verification is unavailable, check GitHub permissions and use **Check again**. Do not weaken the rules to get past a warning.

## Indexing and answers

Let a first index finish. Confirm that the content exists on the default branch and is eligible for indexing. For an answer with limited evidence, [ask about a specific symbol or message](/ask#insufficient-context).

## Build failures

1. If Build is unavailable, check the dashboard reason. Ask an operator to verify the GitHub App key, sandbox image and provider consent.
2. If approval is blocked, confirm the task stage, risk and [reviewer permissions](/permissions).
3. If checks fail, read the failing command. An offline sandbox needs the required test tools and dependencies available locally.
4. If a task is lost, inspect GitHub for an existing PR or branch before creating a replacement.

## Billing and API errors

For an uncredited payment, [check the existing checkout](/billing#pending-payment). For a rejected API request, [compare the response status](/api#limits-and-errors) with the documented limits. Verify the model is enabled for this deployment.

## Report a problem

Include the affected feature, approximate time, expected result and a minimal redacted example. Share private incidents directly with the site operator. Keep credentials, private code and payment details out of public issues.
