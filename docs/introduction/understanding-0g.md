---
id: understanding-0g
title: Understanding 0G
description: "What 0G is today: the frontier super-intelligence lab behind the 0G Private API, the 0G App, the 0GM models and iAI, built on private compute, encrypted storage and an EVM chain."
sidebar_position: 1
---

# Understanding 0G

import LottieAnimation from '@site/src/components/lottieAnimation';

## What is 0G?

0G is the frontier super-intelligence lab solving AI privacy, safety, verifiability, and sovereignty. It gives you private, verifiable AI: prompts that stay sealed, and proof of which model answered.

You can use 0G in three ways: call models through one API, build an app in your browser without writing code, or build directly on the chain and storage network underneath.

## Why 0G exists

Using AI today usually means sending your data to a provider and trusting what comes back. You cannot check who read the prompt, and you cannot check which model produced the answer.

0G removes that trust:

- **Privacy.** Prompts can be encrypted end to end and opened only inside secure hardware. The Router keeps billing metadata only; prompts and completions are never written to storage.
- **Verifiability.** A request can carry proof of which model answered, checkable against the hardware vendor's root of trust.
- **Choice.** You decide how much protection each request needs, and pay in USD or 0G tokens.

## The products

| Product | What it is | Where |
|---|---|---|
| **0G Private API** | One API for 100+ models: Claude, GPT, open-weight models and 0G's own. OpenAI-compatible, with a trust mode per key or per request. | [pc.0g.ai](https://pc.0g.ai) · [Docs](/developer-hub/building-on-0g/compute-network/router/overview) |
| **0G App** | Private chat, a no-code app builder (Zero Studio) and a prompt enhancer. | [app.0g.ai](https://app.0g.ai) |
| **0GM** | 0G's own model family, including 0GM-1.0-35B-A3B. | [Models](/developer-hub/building-on-0g/compute-network/router/models) |
| **iAI** | A token that earns daily credits for the Private API and the 0G App when staked. Issued by Upsteak. | [iai.finance](https://iai.finance) |

## How private inference works

Every request to the Private API is routed by a **trust mode**:

- **Private**: the model runs inside a Trusted Execution Environment (TEE). The prompt enters the enclave encrypted and the response is signed inside it, so the provider cannot read it.
- **Verified**: an attested gateway proves which provider answered and that the reply was not modified.
- **Standard**: the full model catalog, including third-party providers, with no attestation.

The details are in [Trust modes](/developer-hub/building-on-0g/compute-network/router/routing#trust-modes) and [Data Privacy](/developer-hub/building-on-0g/compute-network/router/privacy).

## The infrastructure underneath

| Component | What it does | Start here |
|---|---|---|
| **0G Chain** | An EVM chain secured by validators and staking. Deploy Solidity contracts with the tools you already use. | [Chain](/concepts/chain) |
| **0G Storage** | High-throughput storage for AI datasets, model weights and application data, with Go and TypeScript SDKs. | [Storage](/concepts/storage) |
| **0G Compute** | The provider network behind the Private API, also reachable directly by SDK. | [Compute](/concepts/compute) |

Each one works on its own. You can use 0G Storage or the Private API without deploying anything to 0G Chain.

## Key concepts

<details>
<summary>**What is a Trusted Execution Environment (TEE)?**</summary>

A TEE is a sealed area of a processor. Code and data inside it cannot be read or changed by the machine's operator, and the hardware can produce a signed statement, called an attestation, of exactly what is running inside.

**Why it matters**: it lets you send a prompt to a machine you do not control and still know that its operator cannot read it.
</details>

<details>
<summary>**What does "verifiable" mean here?**</summary>

A verifiable response comes with cryptographic proof of which model produced it. You can check the proof yourself instead of trusting the provider's word.

**Why it matters**: without it, a provider could quietly serve a cheaper model than the one you paid for.
</details>

<details>
<summary>**What is decentralized storage?**</summary>

Instead of sitting on one company's servers, files are stored by many independent operators, and each upload is committed on-chain so any copy can be verified.

**Why it matters**: no single operator can lose, alter or withhold your data.
</details>

## Where to go next

**To call models** → [Router quickstart](/developer-hub/building-on-0g/compute-network/router/quickstart)
**To learn the concepts** → [Concepts](/concepts/chain)
**To build on the chain or storage** → [Build on 0G](/developer-hub/getting-started)
**To operate infrastructure** → [Run a Node](/run-a-node/overview)

## Join the 0G community

- [Discord](https://discord.gg/0gLabs): get help and talk to builders
- [X (Twitter)](https://x.com/0g_Labs): updates and announcements
- [GitHub](https://github.com/0gfoundation/0g-doc): contribute to these docs

<LottieAnimation />
