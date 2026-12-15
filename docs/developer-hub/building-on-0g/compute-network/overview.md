---
id: overview
title: 0G Compute Overview
sidebar_position: 1
description: "Overview of 0G Compute: the 0G Private API (one OpenAI-compatible endpoint, 100+ models, TEE-backed trust modes) and the Direct SDK path to individual providers."
---

# 0G Compute Overview

0G Compute gives you private, verifiable AI inference. Most developers use it through the **0G Private API**: one API key, one endpoint, 100+ models.

## Two ways to use it

| | **[0G Private API (Router)](https://docs.0g.ai/api/overview)** | **[Direct](./direct)** |
|---|---|---|
| What it is | One OpenAI-compatible endpoint in front of every model and provider | SDK calls to individual providers, signed by your wallet |
| Setup | Get an API key at [pc.0g.ai](https://pc.0g.ai) | Install `@0gfoundation/0g-compute-ts-sdk`, manage wallet keys |
| Billing | One balance for every model, paid in USD or 0G tokens | Per-provider sub-accounts funded in 0G tokens |
| Providers | Automatic routing and failover | You choose and fund each provider |
| Best for | Server-side apps, agents, prototypes, coding tools | Browser dApps with wallet signing, per-provider control |

Pick the Private API unless you need wallet-signed requests or per-provider control. A fuller comparison is in [Router vs Direct](./router/comparison).

## 0G Private API

- **One API, 100+ models.** Claude, GPT and open-weight models, plus 0G's own 0GM family, behind `https://router-api.0g.ai/v1`. The live catalog is at [pc.0g.ai](https://pc.0g.ai) and on the [Models](https://docs.0g.ai/api/models) page.
- **Works with the tools you have.** The API is OpenAI-compatible, and [Claude Code, the 0gpc CLI and agent skills](https://docs.0g.ai/tools/claude-code) connect with configuration only.
- **Trust modes.** Choose per API key or per request how strictly a request is routed, from the full catalog down to providers that run the model inside a Trusted Execution Environment (TEE). See [Trust modes](https://docs.0g.ai/api/routing#trust-modes).
- **Zero data retention.** The Router keeps billing metadata only. Prompts and completions are never written to storage. See [Data Privacy](https://docs.0g.ai/api/privacy).

Start with the [Router quickstart](https://docs.0g.ai/quickstart).

## How verification works

Verification comes from hardware, not from trusting the operator:

- **TeeML**: the model itself runs inside a TEE. The prompt enters the enclave encrypted and the response is signed inside it, so the provider cannot read the request.
- **TeeTLS**: 0G's broker runs inside a TEE and relays the request over attested TLS, proving the response came from the real model.
- **Signed responses**: provider responses are signed by the TEE's key, so you can check which model ran. See [Verifiable Execution](https://docs.0g.ai/api/verifiable-execution).

## Direct

The Direct path connects your wallet to individual providers with no intermediary:

1. [Install the SDK](./inference) and pick a provider.
2. [Fund your account](./account-management) and the provider's sub-account.
3. Run [inference](./inference).

Router balances and Direct sub-accounts are separate. Funds in one do not pay for calls in the other.

## For providers

If you operate GPUs, you can serve inference to the network. See [Inference Provider](./inference-provider) for the hardware requirements and setup.

## How Direct settlement works

On the Direct path, providers register their services in a smart contract, you pre-deposit a balance, and each signed request is settled on-chain:

![Direct path: on-chain registration, deposit and settlement between a user and a provider](./architecture.png)
