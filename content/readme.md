---
title: README management
slug: readme
group: Using SARVAS
icon: file
aliases: draft preview delete readme.md
summary: Create or remove a README through a pull request with an exact preview.
status: published
updated: 2026-12-17
---

## Check the repository

Open the repository's **README** tab. Confirm the owner, repository and target branch. Available actions depend on the existing file, write permissions and deployment settings.

## Create a README

1. If a README is missing, start a draft. Review any generated text carefully.
2. Confirm the description, prerequisites and commands match the actual project. Remove any private information or unsupported claims.
3. Review the proposed lines and approve only the content you want to submit.
4. Open the resulting pull request and request review on GitHub.

## Remove a README

Removing the file can eliminate setup instructions and links for new contributors. Check the deletion preview with a maintainer before submitting. The file remains on the default branch until the PR is merged.

## Stale preview

If the file changed while you were reviewing it, reopen the tab and generate a new preview. Compare it against the latest content before approving again. Use [Request a change](/build) for a targeted edit when Build is enabled.
