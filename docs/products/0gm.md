---
id: 0gm
title: 0GM Models
description: "0GM is 0G's own model family: 0GM-1.0-35B-A3B for agentic coding and tool use, and 0GM-1.0-35B-A3B-SIA, which adds a value model that scores outputs. Both are TEE-attested."
keywords: [0GM, 0GM-1.0-35B-A3B, SIA, TEE attestation, TeeML]
---

# 0GM Models

0GM is 0G's own model family. The models are served through the [0G Private API](/developer-hub/building-on-0g/compute-network/router/overview) and run inside a Trusted Execution Environment, so they are available in **Private** mode.

## The models

| | `0gm-1.0-35b-a3b` | `0gm-1.0-35b-a3b-sia` |
|---|---|---|
| What it is | In-house model optimized for agentic coding and tool use. Thinking is enabled by default. | The same 35B model with per-token reward guidance: a 4B value model scores candidate tokens at each decoding step and steers generation toward higher-quality output. |
| Input | Text and images | Text |
| Context window | 262,144 tokens | 32,768 tokens |
| Max output | 32,768 tokens | 8,192 tokens |
| Tool calling | Yes | No |
| API formats | OpenAI and Anthropic Messages | OpenAI |
| Verifiability | TeeML, attested (Intel TDX) | TeeML, attested (Intel TDX) |

These values come from the live catalog and can change. `GET https://router-api.0g.ai/v1/models` is the source of truth, including current pricing.

## TEE attestation

Both models report `"verifiability": "TeeML"` and `"tee_attested": true` in the catalog: the model runs inside an Intel TDX enclave, and the attestation can be verified with [dstack](https://github.com/Dstack-TEE/dstack). `0gm-1.0-35b-a3b` gained TEE attestation and Anthropic Messages API support on 2026-08-19.

To guarantee that a request only reaches an enclave, set the trust mode to Private. See [Data Privacy](/developer-hub/building-on-0g/compute-network/router/privacy).

## Calling 0GM

```bash
curl https://router-api.0g.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-YOUR_API_KEY" \
  -d '{
    "model": "0gm-1.0-35b-a3b",
    "messages": [{"role": "user", "content": "Write a function that reverses a linked list."}],
    "stream": true
  }'
```

Stream long outputs: non-streaming requests to `0gm-1.0-35b-a3b` must complete within about 10 minutes.

`0gm-1.0-35b-a3b` also works with tools that speak the Anthropic Messages API. See [Claude Code](/developer-hub/building-on-0g/compute-network/router/clients/claude-code) for a ready-made configuration.
