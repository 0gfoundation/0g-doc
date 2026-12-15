---
id: glossary
title: Glossary
sidebar_position: 4
description: "Comprehensive glossary of technical terms used in the 0G ecosystem, including AI privacy, verification, blockchain and storage concepts."
---

# Glossary

A comprehensive list of technical terms used throughout the 0G documentation.

## 0-9

**0G**: The frontier superintelligence lab solving AI privacy, safety, verifiability, and sovereignty. Also the name of its network and of the native 0G token.

**0G App**: A no-code AI app builder at [app.0g.ai](https://app.0g.ai), with private chat, a no-code app builder (Zero Studio) and a prompt enhancer.

**0G Private API** (also **0G PC**): One API for 100+ models, at [pc.0g.ai](https://pc.0g.ai). OpenAI- and Anthropic-compatible, with a trust mode per key or per request. Called the Router in the developer docs. See [0G Compute Router](https://docs.0g.ai/api/overview).

**0GM**: 0G's own model family, including 0GM-1.0-35B-A3B.

## A

**a0G**: The token received for staking 0G through [Ascend](https://ascend.finance).

**Agent DNA** (**0G Agent DNA**): ERC-7857 plus the sealed sandbox, with an automatic ERC-8004 listing. An AI agent with an on-chain identity that runs inside a TEE and signs its responses. Formerly documented as "Agentic ID" and, before that, "INFT"; both are deprecated as product names. See [Agent DNA](https://docs.0g.ai/products/agent-dna).

**Agentic ID**: The ERC-7857 token inside Agent DNA: the agent's on-chain record of creation, owner and history. No longer used as the product name. See [The Agentic ID token](https://docs.0g.ai/products/agent-dna/erc7857).

**AgentSeal**: An Agent DNA agent's TEE-bound identity key pair. The agent can use it to sign responses and on-chain updates but cannot view it.

**AI Agent**: An autonomous software program that can perceive its environment, make decisions, and take actions to achieve specific goals.

**Aristotle**: The release name of 0G Mainnet.

**Attestation**: A statement signed by secure hardware describing exactly what is running inside a TEE. Anyone can check it against the hardware vendor's root of trust.

## C

**Chain**: In the context of 0G, refers to the 0G blockchain that serves as the foundational layer for transactions and smart contracts.

**Compute Network**: The distributed network of nodes that provide computational resources for AI inference. See [0G Compute](/concepts/compute).

## D

**Decentralized Storage**: A storage system that distributes data across multiple nodes rather than relying on centralized servers.

## E

**E2EE (End-to-End Encryption)**: Encryption in which the prompt is encrypted on the client and opened only inside the enclave that runs the model. Served on the main endpoint, `router-api.0g.ai`, for models that run in Private mode.

**ERC-721**: The standard interface for non-fungible tokens (NFTs) on Ethereum and EVM-compatible chains.

**ERC-7857**: An extension of ERC-721 that adds support for encrypted metadata, enabling secure transfer of AI agents as NFTs. The Agentic ID token in Agent DNA is an ERC-7857 token. See [The Agentic ID token](https://docs.0g.ai/products/agent-dna/erc7857).

**ERC-8004**: The "Trustless Agents" standard defining on-chain registries (Identity, Reputation, Validation) that make AI agents discoverable, interoperable, and trusted across the ecosystem. 0G officially supports ERC-8004. Every Agent DNA agent is listed automatically. See [ERC-8004 listing and reputation](https://docs.0g.ai/products/agent-dna/erc8004).

**Erasure Coding**: A data protection method that breaks data into fragments and encodes it with redundant pieces to ensure recovery even if some parts are lost.

## G

**Galileo**: The 0G testnet. See [Testnet Overview](/developer-hub/testnet/testnet-overview).

## I

**iData**: An Agent DNA agent's "personality": model, memory, config and skills, stored encrypted. `IntelligentData` is the contract struct name.

**iAI**: A token created by locking a0G. Staking iAI earns daily credits that can be spent on the 0G Private API and in the 0G App. Issued by Upsteak. See [iai.finance](https://iai.finance).

**Inference**: The process of using a trained AI model to make predictions or decisions based on new input data.

## M

**Modular Blockchain**: A blockchain architecture where different functions (consensus, execution, data availability) are separated into specialized layers.

## O

**Operator** (Agent DNA): A wallet the agent's owner appoints to host and pay for the agent's sandbox. The owner keeps the token, settings and credentials.

**Onchain mode**: The payment mode in the 0G App that pays with 0G tokens. It is a payment option, not a trust mode.

**Oracle**: In an Agent DNA transfer, the TEE service that re-encrypts the agent's data key for the new owner and signs a proof that it did.

## P

**Precompile**: Built-in functions in a blockchain that are implemented at the protocol level for optimal performance.

**Proof of Random Access (PoRA)**: 0G's consensus mechanism that ensures data availability by requiring nodes to prove they can access random data samples.

## Q

**Quorum**: A minimum number of nodes required to reach consensus on a decision in a distributed system.

## S

**Sealed Sandbox**: A single Agent DNA agent's TEE-protected container instance, where the agent lives and runs.

**ServeProof** / **X-Agent-Proof**: The proof an Agent DNA agent attaches to a signed response. ServeProof is its on-chain form and X-Agent-Proof is the HTTP response header. See [Security and proofs](https://docs.0g.ai/products/agent-dna/security-and-proofs).

**Sharding**: A scaling technique that divides a network into smaller parts (shards) to process transactions in parallel.

**Storage Node**: A node in the 0G network that stores and serves data to the network.

## T

**TEE (Trusted Execution Environment)**: A secure area of a processor that ensures code and data loaded inside are protected with respect to confidentiality and integrity.

**TeeML**: A verification mode in which the model itself runs inside a TEE. The prompt is opened only inside the enclave and the response is signed there.

**TeeTLS**: A verification mode in which 0G's broker runs inside a TEE and relays the request to the model provider over attested TLS, proving the response came from the real model.

**Testnet**: A test network that mimics the main network but uses test tokens, allowing developers to experiment without real value at risk.

**Trust mode**: The setting that controls which providers a Private API request can be routed to: Private (TeeML only), Verified (TeeML and TeeTLS) or Standard (all providers). See [Trust modes](https://docs.0g.ai/api/routing#trust-modes).

## V

**Validator Node**: A node that participates in consensus by validating transactions and proposing new blocks.

## W

**Web3**: The vision of a decentralized internet built on blockchain technology, emphasizing user ownership and control.

## Z

**Zero-Knowledge Proof (ZKP)**: A cryptographic method where one party can prove to another that a statement is true without revealing any information beyond the validity of the statement.

---

*This glossary is continuously updated as the 0G ecosystem evolves. If you encounter a term not listed here, please contribute by submitting a pull request to our [documentation repository](https://github.com/0gfoundation/0g-foundation-doc).*