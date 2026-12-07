---
id: overview
title: Agent DNA Overview and Quickstart
sidebar_label: Overview & Quickstart
sidebar_position: 1
description: "Create a 0G Agent DNA agent from the CLI: install, log in, deploy, chat and check a signed response. Includes endpoints and contract addresses for mainnet and testnet."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Agent DNA Overview and Quickstart

**0G Agent DNA** is ERC-7857 plus the sealed sandbox, with an automatic ERC-8004 listing: an AI agent with an on-chain identity that runs inside a Trusted Execution Environment and signs its responses. For the concepts and terminology, see [Agent DNA](/concepts/agent-dna).

:::info Versions
This section matches CLI and SDK **0.5.x** (current: 0.5.3), verified 2026-12-05. Agent DNA is live on both 0G mainnet and the Galileo testnet.
:::

:::warning Reset pre-0.5 agents before 2027-01-04
On mainnet, agents still running pre-0.5 images must be reset before **2027-01-04 09:00 UTC** (as of 2026-12-05). The testnet deadline (2026-12-03) has passed. Run `0g-agentdna releases` to see which of your agents are affected.
:::

## Networks

One attestor URL pins the whole environment: its `GET /config` returns the contract addresses, RPC and component IDs for that network.

| | Mainnet | Testnet (Galileo) |
|---|---|---|
| **Attestor** | `https://agentdna.0g.ai` | `https://agentdna-testnet.0g.ai` |
| **Sandbox endpoint** | `https://art.0g.ai` | `https://art-testnet.0g.ai` |
| **Chain ID** | 16661 | 16602 |
| **RPC** | `https://evmrpc.0g.ai` | `https://evmrpc-testnet.0g.ai` |

Mainnet uses real funds. Start on testnet; you can get test tokens from the [faucet](/developer-hub/testnet/testnet-overview).

## Quickstart

### 1. Install the CLI

You need **Node.js 18 or later**; 22 is recommended. The CLI ships inside the SDK package.

```bash
npm install -g @0gfoundation/0g-agentdna
```

### 2. Open the manager and log in

```bash
0g-agentdna
```

This opens the interactive manager. At its prompt, run:

```text
login
```

`login` asks for the attestor URL (pick mainnet or testnet from the table above), your owner key, and a model key for each inference provider you want to use. The built-in providers are 0G Compute, OpenAI and Anthropic. Ghast AI is also registered as a managed provider and needs its own key.

### 3. Check prerequisites and fund the sandbox

```text
doctor
deposit
```

`doctor` checks every deploy prerequisite (attestor, RPC, wallet, gas, sandbox prepaid balance) and prints a one-line fix for anything that fails. The sandbox prepaid balance must be at least 0.1 0G. `deposit` funds the prepaid balance that keeps your agent's sandbox running.

### 4. Create an agent

```text
deploy
```

The wizard asks for a framework, a provider and a model. There are three frameworks: `openclaw`, `hermes` and `prime-agent`. Deploying records the agent on chain and launches its sandbox. When it finishes you get an `agentId`.

### 5. Chat

```text
use <agentId>
```

This enters the agent's session. Type to talk. You can also open a session directly from your shell with `0g-agentdna <agentId>`.

### 6. Check the proof

```text
hello <agentId>
```

`hello` calls the agent's public `/hello` endpoint and checks its identity and the signed proof on the response. See [Security and proofs](./security-and-proofs) for what is checked.

### 7. Check your balance or stop the agent

```text
balance
stop <agentId>
```

Stopping the sandbox does not change the agent's on-chain identity. `start <agentId>` brings it back.

## For developers: the SDK

The same package is the TypeScript SDK. One URL pins the environment:

```ts
import { AgentDNA } from '@0gfoundation/0g-agentdna';

const ag = await AgentDNA.fromAttestor('https://agentdna.0g.ai', {
  account: process.env.PRIVATE_KEY as `0x${string}`, // omit for read-only
});
```

Continue with the [integration guide](./integration).

## What it costs

There is no extra cost beyond your agent's normal running costs: sandbox hosting (paid from the deposit), inference (paid through your provider key) and gas for the agent's on-chain updates.

## Contract addresses

Copied from each attestor's live `/config` on 2026-12-05.

<Tabs>
<TabItem value="mainnet" label="Mainnet (16661)" default>

| Contract | Address |
|---|---|
| AgenticID | `0x92f66386092883f738032c472424255362a2cc6d` |
| TappRegistry | `0x54874f536301c993922dd95097e3902e7fbfe612` |
| TEEDataVerifier | `0x6867b17d0092e8d497d1b5110484138285e4d1b2` |
| VerifiedFeedback | `0x666391a61f3980bf942ce8c3cc8dfd7f2f7b2f4c` |
| FeedbackBatcher | `0x6db5a2a9fe908fa3e83fd8d66ae1dca6a510f794` |
| CloneGate | `0x1d33086b367a9df4b4f4d7a29b35fc1187380303` |
| StandardCloneAuthorizer | `0xea7c23874a7530c9dd42c6c2cdaa52eab0e19ff9` |
| Sandbox provider | `0x1b03d9243c38fd46bd0ae1e07b70f50756c6c334` |
| Sandbox serving | `0x650c16a491ad52db6b7f3053bcad650cb43d2206` |

</TabItem>
<TabItem value="testnet" label="Testnet (16602)">

| Contract | Address |
|---|---|
| AgenticID | `0x34493302287308f565cf3409daadedf4c8895648` |
| TappRegistry | `0x2ce80374318b1d7fb3345724457a182e0ad165c9` |
| TEEDataVerifier | `0x9d48fcce51b4b39fcb6e4bd0840f75a987cef980` |
| VerifiedFeedback | `0xc0c902666078774435429d1fdeb5b1b17d95d583` |
| FeedbackBatcher | `0x9acbb44bca8a4ad4bcf32b8884e366f95195b185` |
| CloneGate | `0xaccdcc5a6569ab25aa144cccfddb882feadabb89` |
| StandardCloneAuthorizer | `0x013a65aea5be739a4bfbd2b368863aba6fb98e6e` |
| Sandbox provider | `0xb769458778b9f79434817f4dcf6f8643dace9a5a` |
| Sandbox serving | `0x3490b9053ac46f7bf71a1cebffcb2be2c1405b41` |

</TabItem>
</Tabs>

The full per-network deployment tables are in [`contracts/DEPLOYMENT.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/contracts/DEPLOYMENT.md) in the protocol repo.

## Upgrading from the old package

The old package `@0gfoundation/0g-agenticid-sdk` keeps working as a compatibility package, and settings and keys migrate automatically to `~/.config/0g-agentdna/`. See the [migration guide](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/MIGRATION.md).

## Next steps

- [CLI](./cli)
- [Integration guide](./integration)
- [The Agentic ID token (ERC-7857)](./erc7857)
- [ERC-8004 listing and reputation](./erc8004)
- [Security and proofs](./security-and-proofs)
