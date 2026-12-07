---
id: integration
title: Agent DNA Integration Guide
sidebar_label: Integration Guide
sidebar_position: 2
description: "Integrate 0G Agent DNA with the TypeScript SDK: bootstrap from the attestor, deploy an agent, chat, change settings, manage credentials and appoint an operator."
---

# Agent DNA Integration Guide

This guide covers the TypeScript SDK, `@0gfoundation/0g-agentdna`. It matches CLI and SDK **0.5.x** (current: 0.5.3), verified 2026-12-05, and is meant as the shared reference for integrators on those versions.

The SDK's own guide in the protocol repo documents every method: [`sdk/typescript/GUIDE.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/GUIDE.md). This page covers the main flows and links there for depth.

## Install

You need **Node.js 18 or later**; 22 is recommended.

```bash
npm install @0gfoundation/0g-agentdna
```

## Bootstrap from the attestor

The attestor's `GET /config` describes its whole environment (contract addresses, RPC, chain), so one URL is all you configure. Switching networks means switching URLs.

```ts
import { AgentDNA } from '@0gfoundation/0g-agentdna';

// Mainnet: https://agentdna.0g.ai (chain 16661, real funds)
// Testnet: https://agentdna-testnet.0g.ai (Galileo, chain 16602)
const ag = await AgentDNA.fromAttestor('https://agentdna-testnet.0g.ai', {
  account: process.env.PRIVATE_KEY as `0x${string}`, // omit for read-only
});
```

### Read-only or signer

| You want to | Pass |
|---|---|
| Read the chain (owner, agent data) | Nothing beyond the attestor URL |
| Write to the chain or manage an agent (deploy, transfer, feedback, start, stop) | `account`: a private key or a viem `Account` |

For a browser wallet, pass your own `walletClient` instead of a key.

### Wiring addresses by hand

If you construct `new AgentDNA({ addresses, … })` yourself, note that `rpcUrl` and `chain` both default to the Galileo testnet. For mainnet pass **both**:

```ts
import { AgentDNA, ZERO_G_MAINNET } from '@0gfoundation/0g-agentdna';

const main = new AgentDNA({
  addresses, // the mainnet set from contracts/DEPLOYMENT.md
  account: process.env.PRIVATE_KEY as `0x${string}`,
  rpcUrl: 'https://evmrpc.0g.ai',
  chain: ZERO_G_MAINNET,
});
```

## Deploy an agent

Deploying mints the Agentic ID token and launches the agent's sandbox. It is asynchronous: the call returns when the attestor accepts the job, and `wait` controls how far to block.

```ts
const { agentId, url } = await ag.agent.deploy(
  {
    name: 'Sage',
    description: 'a helpful agent',
    framework: 'openclaw', // openclaw | hermes | prime-agent
    inference: { provider: '0g-compute', model: '0gm-1.0-35b-a3b' },
    sandbox: { apiKey: process.env.AGENT_API_KEY }, // the model key
  },
  { wait: 'running' }, // 'minted' returns once the token exists; 'running' also waits for the sandbox
);
```

List the registered providers with `ag.agent.listProviders()` and a provider's models with `ag.agent.listModels({ provider })`. The built-in providers are 0G Compute, OpenAI and Anthropic. Ghast AI (`ghastai`) is also registered as a managed provider and needs its own key.

If a deploy ends in the `failed` phase, call `ag.agent.retry(sealId, { apiKey })` instead of deploying again, so the already-minted identity is not orphaned.

## Chat with an agent

```ts
const agent = await ag.agent.client(agentId);

if (agent.chat) {
  const { choices } = await agent.chat(
    [{ role: 'user', content: 'What can you do?' }],
    { model: 'openclaw' }, // the framework you deployed, not an LLM name
  );
  console.log(choices[0].message.content);
}

if (agent.chatStream) {
  for await (const delta of agent.chatStream([{ role: 'user', content: 'Hi' }], { model: 'openclaw' }))
    process.stdout.write(delta);
}
```

`chat` and `chatStream` are present only when the agent declares a chat route and your `ag` has an owner key. The chat route is the owner's channel to the agent and is **not signed**. Signed proofs come from the agent's `/hello` endpoint and its own `/api/*` services; see [Security and proofs](./security-and-proofs).

## Start, stop and reset

```ts
await ag.agent.stop(sealId, sandboxId);
await ag.agent.start(sealId, { apiKey });
await ag.agent.reset(sealId, { apiKey }); // recreate the container from on-chain iData
```

These change the runtime only. The on-chain identity is preserved.

## Settings and switching provider

One settings document per agent says which provider and model it uses and how hard it thinks. Writes replace the whole document and are compare-and-swap, so read first:

```ts
const { settings, version } = await ag.agent.getSettings(sealId);

await ag.agent.setSettings(
  sealId,
  { ...(settings ?? {}), provider: '0g-compute', model: '0gm-1.0-35b-a3b', thinking: 'high' },
  { baseVersion: version },
);
```

A new provider needs a model key for that provider in the agent's credential set: `ag.credentials.setModelKey(sealId, provider, key)`. Details are in [`PROVIDERS.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/PROVIDERS.md).

## Credentials

An owner can give an agent third-party keys (GitHub tokens, API keys, MCP logins). They live in a locked vault. The agent writes a placeholder such as `[[credential:github]]` where a key belongs and the runtime fills it in on the way out, so the agent uses the value without seeing it. A key leaves the vault only with the owner's consent.

Reference: [`docs/credentials.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/docs/credentials.md).

## Operators

The owner can appoint one agent-scoped operator wallet to host and pay for the sandbox. The operator creates the sandbox, funds its own balance and signs runtime lifecycle calls. The owner keeps the token, the settings and the credentials.

```ts
await owner.agent.setOperator(sealId, operatorAddress);
// then, as the operator:
await operator.agent.start(sealId);
```

Reference: [`OPERATORS.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/OPERATORS.md).

## Costs and balances

```ts
await ag.agent.estimateCosts();        // pricing and cost per minute, before you deploy
await ag.agent.runtimeCosts(agentId);  // adds that agent's own gas balance and runway
```

An agent's running costs are sandbox hosting (from the owner's prepaid deposit), inference (through the provider key) and gas for its on-chain updates. To fund the agent's own gas, send to its AgentSeal address with `ag.agent.topUpAgentSeal(agentSeal, amount)`.

## Staying current

When a release replaces an image, agents on the old image keep running through a transition period. `ag.agent.listMyDeployments()` marks them with a `migrate` field, and `ag.agent.releases()` returns the release notes. Reset an affected agent before its deadline.

On mainnet, agents on pre-0.5 images must be reset before **2027-01-04 09:00 UTC** (as of 2026-12-05).

## More in the protocol repo

- [SDK guide](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/GUIDE.md)
- [Migration guide](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/MIGRATION.md)
- [Providers](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/PROVIDERS.md)
- [Operators](https://github.com/0gfoundation/0g-agentic-id/blob/main/sdk/typescript/OPERATORS.md)
- [Changelog](https://github.com/0gfoundation/0g-agentic-id/blob/main/CHANGELOG.md)
- [Contract deployments](https://github.com/0gfoundation/0g-agentic-id/blob/main/contracts/DEPLOYMENT.md)
