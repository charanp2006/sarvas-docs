---
title: Self-hosting
slug: self-hosting
group: Developers
icon: server
aliases: installation server deploy local render vercel modal
summary: Choose a deployment that fits your repository access, storage and model requirements.
status: published
updated: 2026-12-17
---

## Choose an environment

- **Docker Compose** runs the web and agent services together. Use an isolated host for privileged Docker sandbox workloads. Start with [Docker Compose setup](/self-hosting/docker).
- **Local source** gives contributors separate frontend, web and agent processes. Follow the [project README](https://github.com/hschinmayabharadwaj/Sarvas-AI#readme) for the checked-out version.
- **Hosted frontend and API** deployments may have ephemeral storage or no local Docker daemon. Check persistence and Build availability before relying on them. A remote sandbox such as Modal requires its own configuration.

## Plan access

Use a dedicated GitHub App. Set its callback to the application origin plus `/auth/callback`. Install it on selected repositories only. Configure the user allowlist and roles before exposing the site. Verify [repository rules](/repository-rules) with a test repository.

## Choose model and sandbox

Start with the simulator for configuration checks. For real inference, choose a model that fits your hardware and data-sharing policy. Local inference and sandbox execution have different resource requirements. Check [model privacy](/models#repository-context) before enabling external services.

## Prepare for recovery

Back up durable state and retain the original encryption key independently. Verify a restore in isolation. Schedule maintenance after draining active tasks. See the [operator guide](https://github.com/hschinmayabharadwaj/Sarvas-AI/blob/main/SARVAS/docs/SELF_HOSTING.md) for deployment-specific procedures.
