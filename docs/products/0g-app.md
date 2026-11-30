---
id: 0g-app
title: 0G App
description: "The 0G App at app.0g.ai: private chat, a no-code app builder (Zero Studio), a prompt enhancer, Agent Launchpad and 0Genome, running on the same private inference as the 0G Private API."
---

# 0G App

The 0G App, at **[app.0g.ai](https://app.0g.ai)**, is the way to use 0G without writing code. It runs in your browser, and the inference underneath is the same private inference that serves the [0G Private API](/developer-hub/building-on-0g/compute-network/router/overview).

## What you can do

| Feature | What it is |
|---|---|
| **Private Chat** | Chat with the models in the catalog. Chat data is not saved or used for training. |
| **App Builder (Zero Studio)** | Describe an app and launch it from the browser, with no codebase to manage. |
| **Prompt Enhancer** | Rewrites a rough prompt into a clearer one before you send it. |
| **Agent Launchpad** | Launch AI agents from the App. |
| **0Genome** | Available at [app.0g.ai/genome](https://app.0g.ai/genome). |

## Privacy

Each model in the App shows a verifiability badge that matches the trust modes of the Private API:

- **Private**: the model runs inside an enclave, and the provider cannot read your prompt.
- **Verified**: an attested gateway proves which provider answered and that the reply was not modified.
- **Standard**: the wider catalog, with no attestation.

Not every model is available in every mode. See [0G Compute](/concepts/compute) for how the modes work.

## Paying

You can pay in USD or with 0G tokens. Paying with 0G tokens is called **Onchain mode** in the App. It is a payment option and does not change the trust mode of a request.

Staked [iAI](./iai) earns daily credits that you can spend in the App.

## For developers

Everything the App does is also available by API. Start with the [Router quickstart](/developer-hub/building-on-0g/compute-network/router/quickstart).
