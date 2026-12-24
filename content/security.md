---
title: Security & privacy
slug: security
group: Resources
icon: rules
aliases: private data protected paths credentials kill switch audit revoke
summary: Review what SARVAS can access before connecting private code or enabling remote inference.
status: published
updated: 2026-12-24
---

## Credentials and access

The web service uses your GitHub authorization for permitted actions. The agent uses the GitHub App identity for Build operations. Limit installation to selected repositories, restrict site access and protect the operator's encryption key. Personal provider keys and SARVAS developer keys serve [different purposes](/billing#which-key-pays).

GitHub sign-in shares your username, name, verified email, organizations and repositories available to the SARVAS GitHub App. SARVAS uses a session ID stored in an HttpOnly cookie and keeps only a hash of that session ID on the server. GitHub access tokens are encrypted with AES-256-GCM. Sessions expire after a few hours, by default eight.

An audit log records sign-in, questions, proposals, refusals and approvals. Hosted purchases can record checkout identifiers, payment amounts and token usage against a GitHub account. Payments are handled by Razorpay or Dodo Payments. The hosted site also reports anonymous page-view statistics through Vercel Analytics.

## Repository data

Indexing creates a local checkout and search cache. Protected paths such as environment files and private keys are excluded from retrieval. Exclusions cannot catch every sensitive value embedded in ordinary code. Never paste secrets into prompts or assume redaction catches everything.

Read the [privacy policy](https://www.sarvas.tech/privacy) for the hosted service. For a self-hosted instance, confirm provider settings, retention and backups with its administrator.

To answer questions and make changes, SARVAS sends repository excerpts to an AI provider only when the deployment allows it. The dashboard shows the selected model and whether code leaves the host. Build changes run in an isolated sandbox; on the hosted site, sandboxes run on Modal.

Saved personal AI keys are encrypted on the server and remain saved after sign-out. Selecting an OpenRouter model sends submitted messages to OpenRouter and its model provider. [SARVAS API keys](/api) are stored as hashes with only the last six characters and usage records. Messages use the hosted AI provider. Both personal and developer credentials should be revoked or removed when no longer needed.

SARVAS does not sell data or use it for advertising. It does not push to a default branch or approve or merge pull requests. It cannot access repositories where the GitHub App is not installed.

## Review and isolation

Remote providers can receive context when code sharing is authorized. Check the provider before submitting a request. Build checks run in a sandbox with network restrictions. A privileged Docker daemon still requires an isolated host. Review the diff and checks before approving a PR.

## Pause and revoke

Administrators can use the emergency kill switch and review the audit log. If you suspect exposure, pause new work, inspect active tasks, revoke affected credentials at their source and check GitHub for outstanding PRs. A pause cannot undo a completed action.

Sign out to end a browser session. Revoke [API keys](/api#revoke-a-key) separately, revoke SARVAS under GitHub Applications or uninstall the GitHub App to remove repository access. Disconnect from the SARVAS site to end the session. Contact the hosted site's administrator for data removal or recovery.
