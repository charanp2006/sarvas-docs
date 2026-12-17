---
title: API reference
slug: api
group: Developers
icon: code
aliases: developer api key bearer token curl chat completions revoke
summary: List models and send a non-streaming text request using a SARVAS developer key.
status: published
updated: 2026-12-17
---

## Authentication

On a deployment with billing enabled, open **AI & billing → SARVAS API keys**. Confirm a positive available balance and select **Create API key**. Save the secret once in your server's secret store as `SARVAS_API_KEY`. Keep it out of frontend bundles, logs and source control.

Set the base origin for your installation. These examples use a POSIX shell with curl. The key provides text generation access without granting repository or billing administration access.

```sh
export SARVAS_URL="https://www.sarvas.tech"
```

## List models

Send **GET /api/v1/models** with your bearer token. Use a model ID returned for this deployment.

```sh
curl -fsS "$SARVAS_URL/api/v1/models" \
  -H "Authorization: Bearer $SARVAS_API_KEY"
```

## Chat completions

**POST /api/v1/chat/completions** spends hosted credits. Use this small example if the list includes `sarvas`.

```sh
curl -sS "$SARVAS_URL/api/v1/chat/completions" \
  -H "Authorization: Bearer $SARVAS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"sarvas","messages":[{"role":"user","content":"Say hello in one sentence."}],"max_tokens":64}'
```

Read the reply at `choices[0].message.content`. Check `usage.total_tokens` and, for the default model, `usage.charged_tokens`. Repository context is not attached automatically.

## Limits and errors

- Send up to 64 KiB of JSON and 1–32 text messages. Use an optional initial system message and finish with a user request.
- Omit `stream` or use `false`. Set `max_tokens` from 1 to 4096. The default is 512.
- **400** — check model ID, fields and message order. **401** — verify the key is active on this deployment. **413** — reduce the body size.
- **502 or 503** — check service availability and usage before retrying a paid request.

## Revoke a key

Revoke a lost key in **SARVAS API keys**, update dependent services and verify the replacement. Requests already underway may finish. Signing out leaves keys active. A saved personal provider key does not fund API requests.
