---
id: compute
title: 0G Compute
description: "How 0G Compute delivers private, verifiable AI inference: the 0G Private API, trust modes, TEE attestation, end-to-end encryption and the model catalog."
---

# 0G Compute

0G Compute is how 0G runs AI models privately and verifiably. Most people reach it through the **0G Private API** (also called 0G PC, at [pc.0g.ai](https://pc.0g.ai)): one API key and one endpoint for 100+ models.

## The problem it solves

When you call a typical AI API you accept two things on faith:

- **That nobody reads your prompt.** The provider can see, log and keep everything you send.
- **That you got the model you asked for.** Nothing in the response proves which model produced it.

0G Compute replaces both with guarantees you can check.

## What is the 0G Private API?

The Private API is a gateway in front of every model and provider on 0G Compute:

- **One API, 100+ models.** Claude, GPT and open-weight models, plus 0G's own 0GM family. The live catalog, with pricing and capabilities, is at [pc.0g.ai](https://pc.0g.ai).
- **Compatible with the code you have.** It speaks the OpenAI API (`/v1/chat/completions`) and the Anthropic Messages API (`/v1/messages`), so existing SDKs and tools such as Claude Code work by changing the base URL and key.
- **One balance.** Pay in USD or with 0G tokens. There are no subscriptions; you pay per request.
- **Zero data retention.** Prompts and completions are processed in memory and never written to storage. Only billing metadata is kept.

## Trust modes

A trust mode sets how strictly a request is routed. You set it per API key or per request.

| Trust mode | Where the request can go | What you get |
|---|---|---|
| **Private** | Only providers that run the model inside a TEE (TeeML) | Privacy and verifiability. The prompt never leaves the enclave. |
| **Verified** | TeeML and TeeTLS providers | Verifiability. The response provably came from the real model. |
| **Standard** | Every provider, including third-party channels | The full catalog, with no attestation or signed proof. |

The modes are ordered, so a request for Verified can also be served by a Private provider. See [Trust modes](/developer-hub/building-on-0g/compute-network/router/routing#trust-modes) for the request header and [Data Privacy](/developer-hub/building-on-0g/compute-network/router/privacy) for what each mode guarantees.

## How verification works

Verification rests on **Trusted Execution Environments (TEEs)**: sealed areas of a processor whose contents the machine's operator cannot read or change. The hardware signs a statement of exactly what is running inside it. That statement is called an **attestation**, and anyone can check it against the hardware vendor's root of trust.

0G Compute uses TEEs in two ways:

- **TeeML.** The model itself runs inside the TEE. The prompt arrives encrypted, is opened only inside the enclave, and the response is signed there.
- **TeeTLS.** 0G's broker runs inside a TEE and relays the request to the model provider over attested TLS. The broker cannot read the request in transit, and the response is proven to come from the real model. The upstream provider still processes the prompt under its own data policy.

Responses from TEE providers are signed, and the Router can check the signature for you. See [Verifiable Execution](/developer-hub/building-on-0g/compute-network/router/features/verifiable-execution).

## End-to-end encryption

End-to-end encrypted inference is served on the main endpoint, `router-api.0g.ai`, for models that run in Private mode. The prompt is encrypted on the client and opened only inside the enclave that runs the model, so the provider cannot read it.

## The provider network

Behind the API is a network of independent providers who register their services on-chain and are paid per request. You can also skip the gateway and connect your wallet to a provider directly with the SDK. This is the [Direct](/developer-hub/building-on-0g/compute-network/direct) path, used for browser dApps and per-provider control.

## Common questions

<details>
<summary>**Does 0G train on my data?**</summary>

No. Prompts and completions are never stored, so they cannot be used for training.

</details>

<details>
<summary>**Do I need a wallet or 0G tokens?**</summary>

You can pay in USD or with 0G tokens. See [Deposits & Billing](/developer-hub/building-on-0g/compute-network/router/account/deposits).

</details>

<details>
<summary>**Which models run in Private mode?**</summary>

The catalog at [pc.0g.ai](https://pc.0g.ai) shows each model's verification type. The [Models](/developer-hub/building-on-0g/compute-network/router/models) page explains how to read it from the API.

</details>

## Get started

- **Call a model in minutes** → [Router quickstart](/developer-hub/building-on-0g/compute-network/router/quickstart)
- **Understand the two integration paths** → [0G Compute Overview](/developer-hub/building-on-0g/compute-network/overview)
- **Serve models as a provider** → [Inference Provider](/developer-hub/building-on-0g/compute-network/inference-provider)
