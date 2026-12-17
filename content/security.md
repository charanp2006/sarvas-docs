---
title: Security & privacy
slug: security
group: Resources
icon: rules
aliases: private data protected paths credentials kill switch audit revoke
summary: Review what SARVAS can access before connecting private code or enabling remote inference.
status: published
updated: 2026-12-17
---

## Credentials and access

The web service uses your GitHub authorization for permitted actions. The agent uses the GitHub App identity for Build operations. Limit installation to selected repositories, restrict site access and protect the operator's encryption key. Personal provider keys and SARVAS developer keys serve [different purposes](/billing#which-key-pays).

## Repository data

Indexing creates a local checkout and search cache. Protected paths such as environment files and private keys are excluded from retrieval. Exclusions cannot catch every sensitive value embedded in ordinary code. Never paste secrets into prompts or assume redaction catches everything.

Read the [privacy policy](https://www.sarvas.tech/privacy) for the hosted service. For a self-hosted instance, confirm provider settings, retention and backups with its administrator.

## Review and isolation

Remote providers can receive context when code sharing is authorized. Check the provider before submitting a request. Build checks run in a sandbox with network restrictions. A privileged Docker daemon still requires an isolated host. Review the diff and checks before approving a PR.

## Pause and revoke

Administrators can use the emergency kill switch and review the audit log. If you suspect exposure, pause new work, inspect active tasks, revoke affected credentials at their source and check GitHub for outstanding PRs. A pause cannot undo a completed action.

Sign out to end a browser session. Revoke [API keys](/api#revoke-a-key) separately. Contact the operator for data removal or recovery.
