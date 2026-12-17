---
title: Models & providers
slug: models
group: AI & billing
icon: layers
aliases: personal api key byok ollama gemini openrouter model chat
summary: Choose where a request runs and understand what information leaves your environment.
status: published
updated: 2026-12-17
---

## Check the active provider

The site operator chooses available providers. Check the provider shown in SARVAS before making a request. **Simulator** produces demonstration output. **Ollama** can use a model hosted by your team. **Gemini** and remote **OpenAI-compatible** endpoints process requests outside the local application.

## Repository context

Ask can send retrieved excerpts to the selected model. Change requests may share code needed for planning and implementation. Remote processing requires the relevant code-sharing setting. Check your organization's policy before authorizing it.

## Use a personal key

If enabled, open **AI & billing** and choose **Use an external provider key**. Confirm the endpoint and model, then save your key privately. The external provider may bill you. Test with a small request and check the provider's usage.

Switching to hosted mode removes the saved key. Replacing it can interrupt a plan that depends on the prior key. Review outstanding tasks first.

## Model chat

Where enabled, external model chat sends the messages you explicitly enter. It does not automatically attach a repository. Use [Ask](/ask) for cited repository questions or a [SARVAS API key](/api) to integrate text generation into a service.
