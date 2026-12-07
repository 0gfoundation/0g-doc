---
id: agent-dna
title: Agent DNA
sidebar_position: 5
description: "0G Agent DNA gives an AI agent an on-chain identity (ERC-7857), a sealed sandbox to run in and an automatic ERC-8004 listing, so each response can be checked."
---

# Agent DNA

**0G Agent DNA** is ERC-7857 plus the sealed sandbox, with an automatic ERC-8004 listing. In practice it is a working AI agent that has an on-chain identity, keeps its data encrypted, runs inside a Trusted Execution Environment (TEE) and signs its answers, so you can check an agent instead of trusting it.

Agent DNA is live on 0G mainnet and the Galileo testnet. Agent DNA was previously documented here as "Agentic ID"; that name now refers only to the ERC-7857 token inside it.

## The problem

Deploying an agent today means running some code on a server and exposing it. As a user you cannot verify which model it uses, whether its behavior has been changed, or whether the response you received came from the advertised configuration.

The underlying issue is structural: an agent is wholly subordinate to its owner. The owner can change it at any time, with no record and no accountability. The question Agent DNA answers is:

> How do you know the agent serving you is what it claims to be?

## The trust chain

Agent DNA splits that question into four layers. Each one can be verified on its own.

| Layer | Question it answers | What it relies on |
|---|---|---|
| **Chain identity** | Which agent is this, who owns it, and what is its history? | ERC-7857 token, ERC-8004 listing and the AgentSeal registry |
| **Runtime config** | What model, memory and config is it running? | Encrypted iData on 0G Storage, with its fingerprint anchored on chain |
| **Execution environment** | Is the declared thing actually running? | 0g-Tapp (Intel TDX) and an image-hash allowlist |
| **Model inference** | Is the inference trustworthy? | 0G Compute (verifiable inference inside a TEE) |

## Terminology

| Term | Meaning |
|---|---|
| **Agentic ID** | The ERC-7857 token: the agent's on-chain record of creation, owner and history. |
| **`agentId`** | The token ID (`uint256`). The on-chain primary key for an agent. |
| **`sealId`** | A random `bytes32` handle generated at mint. One-to-one with `agentId`. |
| **iData** | The agent's "personality": model, memory, config and skills, stored encrypted. `IntelligentData` is the contract struct name. |
| **AgentSeal** | The TEE-bound identity key pair. The agent can use it to sign responses and save updates on chain, but can never see it. |
| **Sealed Sandbox** | A single agent's TEE-protected container instance, where the agent lives and runs. |
| **0g-Sandbox** | The provider service that creates those containers. 0g-Sandbox is the factory; a Sealed Sandbox is the product. |
| **ServeProof** | The on-chain struct that carries a signed response into the reputation flow. |
| **X-Agent-Proof** | The HTTP response header that carries the same proof on a signed response. |
| **serve-proof** | The umbrella term for both. |

## What you can do with an agent

- **Create** (deploy): records the agent on chain and launches its sandbox.
- **Clone**: copies an agent together with its iData.
- **Transfer or sell**: passes the agent and its full iData to a new owner, with re-encryption.
- **Evolve**: the agent saves changes to its iData on chain as it learns.

An agent has two balances: the **sandbox deposit**, a prepaid balance that keeps its sandbox running, and its **own gas funds**, which pay for its on-chain updates.

## How it uses the rest of 0G

- **[0G Chain](./chain)** holds the Agentic ID token, the ERC-8004 listing and the registries.
- **[0G Storage](./storage)** holds the encrypted iData.
- **[0G Compute](./compute)** is one of the inference providers an agent can use, alongside OpenAI and Anthropic.

## Next steps

- **Create an agent** → [Agent DNA quickstart](/developer-hub/building-on-0g/agent-dna/overview)
- **Build with the SDK** → [Integration guide](/developer-hub/building-on-0g/agent-dna/integration)
- **Understand the proofs** → [Security and proofs](/developer-hub/building-on-0g/agent-dna/security-and-proofs)
