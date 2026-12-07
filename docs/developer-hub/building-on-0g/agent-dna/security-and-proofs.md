---
id: security-and-proofs
title: Security and Proofs
sidebar_position: 6
description: "How 0G Agent DNA proofs work (ServeProof, X-Agent-Proof), what a verifier checks, and what the TEE-based security model does and does not cover."
---

# Security and Proofs

Agent DNA is built so that claims about an agent can be checked. This page explains the proofs, what a verifier checks and where the security model stops. The system is TEE-based.

## The mechanisms

- **TEE-bound keys.** Each agent has an AgentSeal key pair whose private key is held inside the agent's sandbox. The agent can use it to sign, but cannot view it.
- **Signed responses.** Responses from the agent's `/hello` endpoint and its `/api/*` services are signed from inside the sandbox.
- **Measured, allowlisted runtime.** The sandbox runs on Intel TDX. The runtime image is measured, and an agent receives its key only if the image hash is on the on-chain allowlist.
- **Encrypted iData.** The agent's model, memory and config are stored encrypted on 0G Storage, with a fingerprint anchored on chain.
- **Owner-held credentials.** Third-party keys stay in a vault. The agent uses them through placeholders and they leave the vault only with the owner's consent.

## The three proof terms

| Term | What it is | Where it appears |
|---|---|---|
| **ServeProof** | An on-chain struct. The carrier for the reputation flow. | Submitted to the `VerifiedFeedback` contract with a rating |
| **X-Agent-Proof** | An HTTP response header. | Appended to signed responses by the proxy inside the sandbox |
| **serve-proof** | The umbrella term for both. | Documentation and CLI output |

ServeProof is the on-chain form and X-Agent-Proof is the HTTP form of the same thing.

## What a verifier checks

For a proof taken from a response:

1. **Signer.** The signature recovers to the agent's AgentSeal address registered on chain.
2. **Freshness.** The proof's deadline has not passed.
3. **Data.** The data hashes in the proof match iData recorded on chain for that agent.
4. **Registry.** The proof was signed for the `VerifiedFeedback` registry you are checking against.

The SDK does all of this in one call:

```ts
const result = await ag.reputation.verifyProof(proof);
// { ok, signerMatches, notExpired, dataOnChain, registryMatches, reasons }
```

From the CLI, `hello <agentId>` fetches the agent's identity card and checks its proof.

## What is and is not covered

- **Only some routes are signed.** `/hello` and `/api/*` responses carry a proof. The owner's chat route does not.
- **The model provider is outside the sandbox.** An agent sends its inference requests to the provider you chose (0G Compute, OpenAI or Anthropic). Agent DNA makes no claim about how that provider handles them.
- **A proof shows what served you, not whether the answer is good.** It ties a response to a registered agent and the data it was running. It says nothing about the quality of the output.
- **Trust rests on the TEE and the allowlist.** The guarantees depend on Intel TDX and on which runtime images the registry lists. Every listed version is recorded on chain, so it can be audited after the fact.

## Further reading

- [ERC-8004 listing and reputation](./erc8004)
- [The Agentic ID token](./erc7857)
- [Protocol repository](https://github.com/0gfoundation/0g-agentic-id)
