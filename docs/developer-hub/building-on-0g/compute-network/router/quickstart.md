---
id: quickstart
title: Quickstart
sidebar_position: 2
description: "Four steps from zero to your first inference request."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Quickstart

Four steps. Five minutes.

## 1. Sign In

Visit **[pc.0g.ai](https://pc.0g.ai)** and sign in. You do not need a crypto wallet: sign in with Google, X/Twitter, Discord, or TikTok. If you prefer to pay with 0G tokens, connect MetaMask or WalletConnect instead.

## 2. Add Funds

New accounts bill in USD by default. Binding an email address grants a **$1 welcome credit**, enough to send your first requests. To add more, top up by card (USD Mode, processed by Stripe).

You can instead deposit 0G tokens to the Router's on-chain payment contract. That balance lives on-chain and is debited per request.

See [Deposits & Billing](./account/deposits) for how costs are calculated and how to check your balance.

## 3. Create an API Key

In **Dashboard → API Keys**, click **Create**. You'll get a secret starting with `sk-` — the API key used for inference calls. See [Authentication](./authentication) for the difference between `sk-` API keys and `mk-` management keys.

Store it somewhere safe — the Router never shows it again.

## 4. Send Your First Request

<Tabs>
<TabItem value="curl" label="cURL" default>

```bash
curl https://router-api.0g.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-YOUR_API_KEY" \
  -d '{
    "model": "glm-5.2",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'
```

</TabItem>
<TabItem value="python" label="Python (OpenAI SDK)">

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://router-api.0g.ai/v1",
    api_key="sk-YOUR_API_KEY",
)

response = client.chat.completions.create(
    model="glm-5.2",
    messages=[{"role": "user", "content": "Hello!"}],
)

print(response.choices[0].message.content)
```

</TabItem>
<TabItem value="js" label="JavaScript (OpenAI SDK)">

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://router-api.0g.ai/v1",
  apiKey: "sk-YOUR_API_KEY",
});

const response = await client.chat.completions.create({
  model: "glm-5.2",
  messages: [{ role: "user", content: "Hello!" }],
});

console.log(response.choices[0].message.content);
```

</TabItem>
</Tabs>

That's it. You're talking to a decentralized TEE-backed provider through an OpenAI-compatible API.

## Next Steps

- **[Chat Completions](./features/chat-completions)** — streaming, tool calling, system prompts
- **[Provider Routing](./routing)** — route by latency, price, or specific provider
- **[0gpc CLI](./clients/0gpc-cli)** — connect Claude Code, OpenCode, Pi, or Hermes Agent with one command, no hand-edited config
- **[Claude Code](./clients/claude-code)** — point Claude Code at the Router, including auto mode's permission gate
- **[Models](./models)** — browse the catalog with live pricing
