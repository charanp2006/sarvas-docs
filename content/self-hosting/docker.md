---
title: Docker Compose
slug: self-hosting/docker
group: Developers
icon: server
aliases: install setup docker compose ollama backup
summary: Start a local SARVAS instance and check it before connecting a real project.
status: published
updated: 2026-12-17
---

## Requirements

Use a trusted checkout with Docker Engine 24+ or Docker Desktop, Compose 2.20+ and Python 3.9+ for setup. Start with at least two CPU cores and 4 GB RAM. Bundled local inference needs substantially more memory. Run the commands from the checkout's `SARVAS` directory.

```sh
docker compose version
python3 --version
```

## Configure GitHub

Create a GitHub App under the account that owns the test repository. Set the local callback to `http://localhost:8765/auth/callback`. Follow the [operator guide](https://github.com/hschinmayabharadwaj/Sarvas-AI/blob/main/SARVAS/docs/SELF_HOSTING.md) for required permissions. Install it on one test repository. Keep the OAuth secret and Build private key outside source control.

## Run setup

```sh
python3 scripts/setup.py
python3 scripts/setup.py --check
```

Use the simulator for a first smoke test. Resolve configuration errors before continuing. Keep generated secrets private. Docker Build mode runs a privileged daemon and belongs on an isolated machine.

## Start and verify

```sh
docker compose up -d --build
docker compose ps
```

If you configured bundled Ollama, use `docker compose --profile local-ai up -d --build` instead. Wait for healthy web and agent services. Open [localhost:8765](http://localhost:8765/), sign in and select the test repository. Check [repository rules](/repository-rules) and [Ask](/ask). Simulator responses do not validate real inference.

## Maintenance

For startup failures, inspect `docker compose logs web agent` locally. Redact sensitive values before sharing. Drain tasks, take a consistent database backup and preserve encryption material and the kill switch separately before upgrading. Recheck setup, rebuild with the same profile and repeat the login test. Never delete persistent volumes as a troubleshooting shortcut.
