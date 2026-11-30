---
id: security
title: Security Policy
sidebar_position: 4
description: "0G security overview: the security model for private inference, and completed audit reports."
---

# Security Policy

At 0G, we prioritize the security and integrity of our platform. Our commitment to security is reflected in our security model and our audits.

## Security model for private inference

Private inference on 0G rests on hardware isolation, not on trusting an operator:

- **Enclaves.** In Private mode the model runs inside a Trusted Execution Environment (TEE). The prompt is opened only inside the enclave, so the provider operating the hardware cannot read it.
- **Attestation.** The enclave publishes a hardware attestation of what is running inside it. Anyone can check it against the hardware vendor's root of trust.
- **Attested routing.** In Verified mode an attested gateway proves which provider answered and that the reply was not modified.
- **End-to-end encryption.** For models that run in Private mode, the prompt is encrypted on the client and opened only inside the enclave. This is served on the main endpoint, `router-api.0g.ai`.
- **Zero data retention.** The Router never writes prompts or completions to storage. Only billing metadata is kept.

Only part of the model catalog is TEE-attested. The catalog shows which models are, and a Private trust mode guarantees that a request reaches only those. Details: [Data Privacy](/developer-hub/building-on-0g/compute-network/router/privacy) and [Verifiable Execution](/developer-hub/building-on-0g/compute-network/router/features/verifiable-execution).

## Audits

We regularly conduct thorough security audits of our smart contracts, protocols, and infrastructure to ensure the highest level of security for our users.

### Recent Audits 

| Date | Auditor | Scope | Report |
|------|---------|-------|--------|
| Aug 2024 - Sept 2024 | Halborn | 0G Storage | [Report](https://github.com/0gfoundation/0g-doc/blob/main/audit/Halborn%200G%20Storage%20Node%20Audit.pdf) |
| Aug 2024 | Zellic | 0G Storage and 0G DA | [Report](https://github.com/0gfoundation/0g-doc/blob/main/audit/Zellic%200G%20Storage%20and%200G%20DA%20Audit.pdf) |
| Aug 2025 | Octane | 0G Chain | [Report](https://drive.google.com/file/d/1SgL-PDL_8jzDTUMQ9pO28OQVCP2IeqHR/view) |

For a complete list of our audits and their detailed reports, please visit our [GitHub repository](https://github.com/0gfoundation/0g-doc/tree/main/audit).
