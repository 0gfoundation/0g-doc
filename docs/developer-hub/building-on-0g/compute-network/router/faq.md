---
id: faq
title: Router FAQ
sidebar_position: 12
description: "Frequently asked questions about the 0G Compute Router."
---

# Router FAQ

## I deposited on compute-marketplace.0g.ai but don't see my balance on pc.0g.ai — where did my 0G go?

Nowhere. Those funds live in **per-provider sub-accounts** under the [Direct](../direct) flow, and pc.0g.ai defaults to showing the **Router** balance, which is a different on-chain pool.

Click the **Advanced** toggle in the top-right of pc.0g.ai. Advanced mode is the same Direct flow you've been using, just embedded in the new UI — your sub-account balances appear there.

See [Router vs Advanced Mode](./comparison#pc0gai-router-vs-advanced-mode) for a side-by-side breakdown of the two systems.

## Do I need a wallet to use the Router?

No. Privacy should not require a crypto wallet. With USD Mode you sign in at [pc.0g.ai](https://pc.0g.ai) with a social account (Google, X/Twitter, Discord, TikTok), top up by card, and create API keys, without a wallet at any point.

If you prefer to pay with 0G tokens, connect MetaMask or WalletConnect and deposit on-chain. Either way, your application code only sends `Authorization: Bearer sk-…`.

## What is TEE and why does it matter?

A **Trusted Execution Environment** is a hardware-isolated region where code runs with cryptographic attestation of exactly what was executed. Models that run in Private or Verified mode are served from a TEE and carry an attestation. Not every model in the catalog is TEE-attested; the [catalog](./models) shows which ones are.

This is what makes "decentralized inference" meaningful: you can verify, out-of-band, that the model you asked for is the model that ran — not a silently-swapped cheaper model.

## How do I pay?

USD or 0G tokens. New accounts bill in USD by default: top up by card (USD Mode, processed by Stripe), and binding an email address grants a $1 welcome credit. You can instead deposit 0G tokens to the Router payment contract. See [Deposits & Billing](./account/deposits).

## Is the Router really OpenAI-compatible?

Yes. Any OpenAI client library — `openai-python`, `openai-node`, LangChain, LlamaIndex, Vercel AI SDK, etc. — works by changing `base_url` to `https://router-api.0g.ai/v1` and `api_key` to your Router key.

## How is pricing set?

Each provider declares prices per model (input tokens, output tokens). The Router publishes these in `/v1/models`. When you route with `sort: "price"`, the cheapest provider wins; otherwise failover picks a healthy provider regardless of price.

There is no Router markup on top of provider prices — what you see in the catalog is what you pay.

## What are trust modes, and is my prompt encrypted?

A trust mode controls which providers a request can reach:

- **Private**: the model runs inside an enclave (TeeML). Requests can be end-to-end encrypted, and the provider cannot read the prompt.
- **Verified**: an attested gateway (TeeTLS) proves which provider answered and that the reply was not modified.
- **Standard**: the full catalog, with no attestation.

End-to-end encryption is served on the main endpoint, `router-api.0g.ai`, for models that run in Private mode. Set a trust mode per API key or per request. See [Data Privacy](./privacy) and [Trust modes](./routing#trust-modes).

## What happens if no providers are available?

If every provider for your chosen model is unhealthy, you get `503 no_providers_available`. The Router does **not** fall back to a different model — picking a model is your decision. Choose a different model yourself, or wait and retry.

## Does the Router store my prompts?

No. The Router persists only billing metadata (token counts, model, provider, timestamp). Request and response bodies are not stored. If you need content audit logs, log them yourself on the caller side.

## Can I run my own provider?

Yes. See the [Inference Provider Setup](../inference-provider) guide. Once you're registered and healthy, the Router will start routing traffic to you alongside existing providers.

## Why does Claude Code's WebSearch find nothing?

Claude Code's built-in WebSearch runs only on the `claude-*` models. Other models, including `glm-5.3` and `0gm-1.0-35b-a3b`, ignore it **without an error** and answer without searching. Claude Code can send the search to the model in `ANTHROPIC_DEFAULT_HAIKU_MODEL` rather than your main model, so check that slot too. WebFetch works with every model. See [Claude Code: web search and web fetch](./clients/claude-code#web-search-and-web-fetch).

## Where do I get help?

- [**Discord**](https://discord.gg/0glabs) — the `#compute` channel
- [**GitHub Issues**](https://github.com/0gfoundation) for bug reports
