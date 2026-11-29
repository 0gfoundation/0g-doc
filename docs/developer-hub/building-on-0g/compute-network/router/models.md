---
id: models
title: Models
sidebar_position: 4
description: "Browse the live model catalog — pricing, context window, capabilities, and provider count."
---

# Models

The model catalog is served live by the Router. You can browse it two ways:

- **Web UI** — **[pc.0g.ai](https://pc.0g.ai)** shows every model with current pricing, the number of healthy providers, and capability badges (streaming, tool calling, vision, etc.).
- **API** — `GET /v1/models` returns the same data in OpenAI's list format. No authentication required.

## Listing Models

```bash
curl https://router-api.0g.ai/v1/models
```

```json
{
  "object": "list",
  "data": [
    {
      "id": "0gm-1.0-35b-a3b",
      "object": "model",
      "owned_by": "0G Foundation",
      "name": "0GM-1.0-35B-A3B",
      "type": "chatbot",
      "context_length": 262144,
      "max_completion_tokens": 32768,
      "supported_parameters": ["temperature", "top_p", "max_tokens", "tools", "reasoning_effort", "stream"],
      "supported_formats": ["openai", "anthropic"],
      "pricing": {
        "prompt": "780000000000",
        "completion": "4680000000000"
      },
      "pricing_usd": {
        "prompt": "0.00000008",
        "completion": "0.00000048"
      },
      "verifiability": "TeeML",
      "tee_attested": true,
      "provider_count": 1
    }
  ]
}
```

The example is shortened; the live response carries more fields and its values change over time.

`pricing` is in **neuron per token** (1e18 neuron = 1 0G) and `pricing_usd` is in USD per token. Multiply by `input_tokens` / `output_tokens` to estimate cost.

## Fields worth knowing

| Field | What it tells you |
|---|---|
| `id` | The canonical model ID to send as `model`. |
| `type` | The service type, such as `chatbot`, `text-to-image`, `video-generation`, `text-to-speech`, `speech-to-text` or `embedding`. |
| `supported_parameters` | The request parameters the model accepts, for example `tools` or `reasoning_effort`. |
| `supported_formats` | The API formats the model can be called through: `openai` (`/v1/chat/completions`), `anthropic` (`/v1/messages`) and `responses`. |
| `pricing_usd` | Price in USD per token. |
| `verifiability` | `TeeML` or `TeeTLS` when the model is served from a TEE. Absent otherwise. |
| `tee_attested` | `true` when the model carries a TEE attestation. |

### API formats

Every model supports the `openai` format. `/v1/messages` works **only** for models whose `supported_formats` includes `anthropic`; calling it with an OpenAI-only model is rejected with a message pointing you to `POST /v1/chat/completions`.

### TEE attestation

Only part of the catalog is TEE-attested. To list the models that are:

```bash
curl -s https://router-api.0g.ai/v1/models | jq '.data[] | select(.tee_attested == true) | .id'
```

### Legacy model IDs

Model IDs were previously provider-style names. `GET /v1/models?legacy=true` returns the catalog with those older IDs, for clients that still use them. Use the canonical IDs for new work.

## Capability Flags

Not every model supports every feature. Before relying on **tool calling**, **vision input**, or **JSON mode**, check the model's entry in the Web UI or in the `/v1/models` response — capability flags are shown on each model card and in the API payload.

If you send a `tools` field to a model that doesn't support it, the Router returns `400 Bad Request` rather than silently dropping the parameter.

## Listing Providers for a Model

```bash
curl "https://router-api.0g.ai/v1/providers?model=glm-5.2"
```

Returns every TEE-acknowledged provider serving that model, with on-chain address, observed latency, and TEE attestation info. Use these addresses with the [`X-0G-Provider-Address` header](./routing) if you want deterministic routing.

Each entry also carries `provider_identity` — the operator-declared name of the upstream channel serving that endpoint (for example `aliyun` or `openrouter`). It is a routing label, not an attested property; `verifiability` remains the trust signal. Endpoints serving a model through a single native channel omit the field. To route by channel, use the [`X-0G-Provider-Identity` header](./routing#header-reference) — it filters candidates rather than pinning one endpoint unless combined with an address. Independently of any pin, your usage history records which identity served each request.

Query parameters:

| Field          | Description                                                        |
| -------------- | ------------------------------------------------------------------ |
| `model`        | Filter to providers serving a specific model ID                    |
| `service_type` | Filter by service type (e.g. `chatbot`, `text-to-image`, `speech-to-text`) |
