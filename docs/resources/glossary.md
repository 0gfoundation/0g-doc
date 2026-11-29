---
id: glossary
title: Glossary
sidebar_position: 4
description: "Comprehensive glossary of technical terms used in the 0G ecosystem, including AI privacy, verification, blockchain and storage concepts."
---

# Glossary

A comprehensive list of technical terms used throughout the 0G documentation.

## 0-9

**0G**: The frontier super-intelligence lab solving AI privacy, safety, verifiability, and sovereignty. Also the name of its network and of the native 0G token.

**0G App**: A no-code AI app builder at [app.0g.ai](https://app.0g.ai), with private chat, a no-code app builder (Zero Studio) and a prompt enhancer.

**0G Private API** (also **0G PC**): One API for 100+ models, at [pc.0g.ai](https://pc.0g.ai). OpenAI- and Anthropic-compatible, with a trust mode per key or per request. Called the Router in the developer docs. See [0G Compute Router](/developer-hub/building-on-0g/compute-network/router/overview).

**0GM**: 0G's own model family, including 0GM-1.0-35B-A3B.

## A

**a0G**: The token received for staking 0G through [Ascend](https://ascend.finance).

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

**ERC-7857**: An extension of ERC-721 that adds support for encrypted metadata, enabling secure transfer of AI agents as NFTs.

**ERC-8004**: The "Trustless Agents" standard defining on-chain registries (Identity, Reputation, Validation) that make AI agents discoverable, interoperable, and trusted across the ecosystem. 0G officially supports ERC-8004. See [ERC-8004 Trustless Agents](/developer-hub/building-on-0g/agentic-id/erc8004).

**Erasure Coding**: A data protection method that breaks data into fragments and encodes it with redundant pieces to ensure recovery even if some parts are lost.

## G

**Galileo**: The 0G testnet. See [Testnet Overview](/developer-hub/testnet/testnet-overview).

## I

**iAI**: A token created by locking a0G. Staking iAI earns daily credits that can be spent on the 0G Private API and in the 0G App. Issued by Upsteak. See [iai.finance](https://iai.finance).

**Inference**: The process of using a trained AI model to make predictions or decisions based on new input data.

**Agentic ID** (formerly **INFT**, "Intelligent Non-Fungible Token"): NFTs that can encapsulate AI agents with their intelligence and capabilities intact. Compatible with [ERC-8004](/developer-hub/building-on-0g/agentic-id/erc8004) for cross-ecosystem discoverability. See [Agentic IDs](/concepts/agentic-id).

## M

**Modular Blockchain**: A blockchain architecture where different functions (consensus, execution, data availability) are separated into specialized layers.

## O

**Onchain mode**: The payment mode in the 0G App that pays with 0G tokens. It is a payment option, not a trust mode.

**Oracle**: In the context of Agentic IDs (formerly INFTs), a service that verifies the integrity of metadata transfers using either TEE or ZKP technology.

## P

**Precompile**: Built-in functions in a blockchain that are implemented at the protocol level for optimal performance.

**Proof of Random Access (PoRA)**: 0G's consensus mechanism that ensures data availability by requiring nodes to prove they can access random data samples.

## Q

**Quorum**: A minimum number of nodes required to reach consensus on a decision in a distributed system.

## S

**Sharding**: A scaling technique that divides a network into smaller parts (shards) to process transactions in parallel.

**Storage Node**: A node in the 0G network that stores and serves data to the network.

## T

**TEE (Trusted Execution Environment)**: A secure area of a processor that ensures code and data loaded inside are protected with respect to confidentiality and integrity.

**TeeML**: A verification mode in which the model itself runs inside a TEE. The prompt is opened only inside the enclave and the response is signed there.

**TeeTLS**: A verification mode in which 0G's broker runs inside a TEE and relays the request to the model provider over attested TLS, proving the response came from the real model.

**Testnet**: A test network that mimics the main network but uses test tokens, allowing developers to experiment without real value at risk.

**Trust mode**: The setting that controls which providers a Private API request can be routed to: Private (TeeML only), Verified (TeeML and TeeTLS) or Standard (all providers). See [Trust modes](/developer-hub/building-on-0g/compute-network/router/routing#trust-modes).

## V

**Validator Node**: A node that participates in consensus by validating transactions and proposing new blocks.

## W

**Web3**: The vision of a decentralized internet built on blockchain technology, emphasizing user ownership and control.

## Z

**Zero-Knowledge Proof (ZKP)**: A cryptographic method where one party can prove to another that a statement is true without revealing any information beyond the validity of the statement.

---

*This glossary is continuously updated as the 0G ecosystem evolves. If you encounter a term not listed here, please contribute by submitting a pull request to our [documentation repository](https://github.com/0gfoundation/0g-doc).*