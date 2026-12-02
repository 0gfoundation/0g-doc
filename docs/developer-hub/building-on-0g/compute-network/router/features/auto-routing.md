---
id: auto-routing
title: Auto Routing
sidebar_position: 2
description: "Send model \"0g/auto\" and let the Router pick the model for the task: an encrypted classifier reads the conversation's opening, and response headers tell you which model answered."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Auto Routing

Set `"model": "0g/auto"` and the Router picks the model for you. It reads the opening of the conversation, decides what kind of task it is, such as debugging code, solving a math problem or small talk, and sends the request to a model chosen for that task: 0G's own models first for most tasks, otherwise the models most used for that task across the industry. The response is that model's normal response, plus headers that say which model answered and why.

It works on `POST /v1/chat/completions` and `POST /v1/messages`, streaming or not.

## How it works

1. **Classify.** The opening of the conversation goes to a small classifier model, `vela-2.0-9b`. The opening is the system prompt plus the first user message, truncated. The classifier returns one [task category](#task-categories). This call is **end-to-end encrypted**: the Router forwards it without being able to read it.
2. **Pick.** The Router walks its [ranking](#how-models-are-ranked) for that task and takes the first model that can serve the request: it accepts the request's inputs (for example images), supports the API format (Chat Completions or Messages), and is allowed by your [routing headers](../routing.md). So the same task can get a different model on `/v1/messages` than on `/v1/chat/completions`.
3. **Send.** The request is sent as if you had named that model. Everything else in your request is kept as you sent it.

Only text is read for the classification. Images are not sent to the classifier; the Router only uses the fact that the request contains images to choose among models that accept them.

The task for an opening is remembered for 24 hours, separately for each API key. Later turns of the same conversation repeat the opening, so they are not classified again and stay on the same model.

## Usage

<Tabs>
<TabItem value="chat" label="Chat Completions" default>

```bash
curl -i https://router-api.0g.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-YOUR_API_KEY" \
  -d '{
    "model": "0g/auto",
    "messages": [{"role": "user", "content": "Why does my C++ program segfault when I return a reference to a local variable?"}],
    "max_tokens": 300
  }'
```

</TabItem>
<TabItem value="messages" label="Messages">

```bash
curl -i https://router-api.0g.ai/v1/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-YOUR_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -d '{
    "model": "0g/auto",
    "max_tokens": 300,
    "messages": [{"role": "user", "content": "What is the derivative of x^3 * sin(x)?"}]
  }'
```

</TabItem>
<TabItem value="python" label="Python (OpenAI SDK)">

```python
from openai import OpenAI

client = OpenAI(base_url="https://router-api.0g.ai/v1", api_key="sk-YOUR_API_KEY")

raw = client.chat.completions.with_raw_response.create(
    model="0g/auto",
    messages=[{"role": "user", "content": "Why does my C++ program segfault when I return a reference to a local variable?"}],
    max_tokens=300,
)
completion = raw.parse()
print(raw.headers.get("X-0G-Auto-Task"), "->", raw.headers.get("X-0G-Auto-Model"))
print(completion.choices[0].message.content)
```

</TabItem>
</Tabs>

The response headers of the Chat Completions example:

```
HTTP/1.1 200 OK
X-0g-Auto-Classifier-E2ee: sealed
X-0g-Auto-Model: 0gm-1.0
X-0g-Auto-Task: software.debugging
```

The body's `model` field is also the model that answered, here `0gm-1.0`.

## Response headers

| Header | Example | Meaning |
| --- | --- | --- |
| `X-0G-Auto-Model` | `0gm-1.0` | The model that served the request |
| `X-0G-Auto-Task` | `software.debugging` | The [task category](#task-categories) the classifier chose; `general` when the request was not classified |
| `X-0G-Auto-Classifier-E2EE` | `sealed` | `sealed` when the classification was end-to-end encrypted, `none` when it was sent in the clear (see [Encryption](#encryption)). Absent when the request was not classified |

The headers are sent on streaming responses too, before the first chunk. Browsers can read them: they are listed in `Access-Control-Expose-Headers`.

## When the request is not classified

The task is `general` and no classifier call is made when:

- **You pin a provider** with `X-0G-Provider-Address` (or `provider.address` in the body). The classifier cannot run on that provider, and sending your opening to another provider would go against the pin.
- **The classification fails or takes longer than 5 seconds.** The request still goes ahead. The `general` result is remembered for one hour, so the conversation does not switch models while the classifier is unavailable.

For `general`, the Router uses its fallback list, which starts with 0G's own models: `0gm-1.0`, `glm-5.3-flash`, `deepseek-v4.1-flash-1017-abliterated`, `glm-5.3`, then `glm-5.3-flashx`, `deepseek-v4-pro`, `qwen3.7-plus`, in that order. The same list follows every task's own ranking.

## Encryption

The classifier call is end-to-end encrypted by default. Whether the main request is encrypted depends on the model that is picked, exactly as when you name that model yourself: `0gm-1.0` and `glm-5.3` are end-to-end encrypted, other models are not. The `X-0G-E2EE` response header says which happened: `sealed` or `none`.

To make sure that the whole conversation is encrypted, send the `X-0G-Encrypted-Transit: required` request header. The Router then only picks models that can be end-to-end encrypted:

```bash
curl -i https://router-api.0g.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-YOUR_API_KEY" \
  -H "X-0G-Encrypted-Transit: required" \
  -d '{
    "model": "0g/auto",
    "messages": [{"role": "user", "content": "What is the derivative of x^3 * sin(x)?"}],
    "max_tokens": 300
  }'
```

A math question normally goes to the top of the leaderboard for `information.math_logic`, which is not encrypted. With the header it goes to `0gm-1.0` instead, and `X-0G-E2EE` is `sealed`.

With `X-0G-Encrypted-Transit: off`, you allow the classification to be sent in the clear; `X-0G-Auto-Classifier-E2EE` is then `none`.

## Task categories

The categories follow [OpenRouter's task taxonomy](https://openrouter.ai/rankings), grouped by the part before the dot.

| Task | What it covers |
| --- | --- |
| `software.implementation` | Writing new code: a function, class, script, feature or UI, or editing files in a codebase |
| `software.debugging` | Finding and fixing the cause of an error, crash, failing test or wrong behaviour |
| `software.code_review` | Reviewing code for quality, bugs, style or correctness |
| `software.refactoring_optimization` | Restructuring, cleaning up or speeding up existing code |
| `software.testing_verification` | Writing or running tests and other checks |
| `software.code_explanation_documentation` | Explaining what code does, or writing comments and documentation |
| `software.architecture_requirements_planning` | Designing systems, or writing requirements, specs or technical plans |
| `software.database_sql` | Writing or optimizing SQL queries, schemas or migrations |
| `software.infrastructure_devops` | Dockerfiles, Kubernetes, Terraform, CI/CD, shell commands, servers and deployments |
| `software.security_assessment` | Assessing code, systems or configurations for security risks |
| `information.factual_qa` | Answering a factual or general-knowledge question |
| `information.context_grounded_qa` | Answering a question from documents or text you provide |
| `information.explanation_tutoring` | Explaining or teaching a concept step by step |
| `information.math_logic` | Solving math problems, proofs, calculations or logic puzzles |
| `information.research_synthesis` | Researching a topic in depth and writing it up |
| `information.planning_decision_support` | Weighing options, making a plan or recommending a decision |
| `writing.drafting` | Writing articles, marketing copy, emails, reports or other prose |
| `writing.rewriting_editing` | Rewriting, editing, proofreading or changing the tone of a text |
| `writing.summarization` | Condensing a text into a shorter summary |
| `writing.translation_localization` | Translating text between languages, or adapting it for a locale |
| `data.extraction` | Pulling structured fields out of unstructured text |
| `data.transformation` | Converting, cleaning or reshaping data between formats |
| `data.classification_tagging` | Assigning labels, categories, sentiment or tags |
| `data.analysis` | Finding patterns, trends or statistics in data you provide |
| `data.evaluation` | Judging, scoring or comparing items against criteria |
| `data.reconciliation_consolidation` | Matching, merging or de-duplicating records from several sources |
| `data.visualization` | Producing charts, graphs or dashboards from data |
| `assistance.casual_conversation` | Casual chat, greetings and small talk |
| `assistance.advice_coaching` | Advice or coaching for your own situation |
| `assistance.service_issue_resolution` | Handling a customer's service issue, complaint or order |
| `assistance.transactional_assistance` | Everyday errands: booking, ordering, scheduling, short messages |
| `assistance.workflow_control` | Acting as an agent: multi-step tasks, tool and API calls, web search |
| `creative.creative_writing` | Fiction, poetry, lyrics and scripts |
| `creative.interactive_roleplay` | Role-play and interactive fiction |

## How models are ranked

Each task has a ranking, tried in order until a model can serve the request:

- **0G's own models first** for conversation, question answering, writing, translation, summarization, extraction, classification, customer support, creative work and every `software.*` task: `0gm-1.0`, `glm-5.3-flash`, `deepseek-v4.1-flash-1017-abliterated`, `glm-5.3`, in that order. `glm-5.3` does not accept images, so a request with images skips it.
- **Then the leaderboard.** For research, math, planning, data analysis and evaluation, and agent-style tasks (`assistance.workflow_control`), the ranking starts here. It follows [OpenRouter's per-task leaderboard](https://openrouter.ai/rankings) by share of tokens over 30 days, limited to models that 0G serves. The Router checks the leaderboard once every 7 days and updates the ranking when it has changed.
- **Then the `general` list** (see [When the request is not classified](#when-the-request-is-not-classified)).

## Pricing

- The main request is billed at the price of the model that answered, as if you had named it.
- Each classification is billed as a separate request to the classifier model (Vela) on your usage: about 1,050 input tokens, about $0.00004 at current prices.
- The classification is not billed again when its result is remembered (later turns of the same conversation), or when the request is not classified.

## Errors

| Status | `error.code` | When |
| --- | --- | --- |
| `400` | `auto_no_eligible_model` | No model in the task's ranking can serve this request. For example, with `X-0G-Encrypted-Transit: required` and an image, when no model that can be encrypted both fits the task and accepts images. The message names the task and the models that were tried. Send the request again with a model named explicitly |
| `502` | — | The Router could not choose the model, for example when its model choice did not answer |

Other errors are the same as for any request: see [Errors](../errors.md).

## Limits

- Only `POST /v1/chat/completions` and `POST /v1/messages`. Other endpoints do not accept `0g/auto`.
- The classifier reads at most the system prompt's first 2,000 bytes and the first user message's first 6,000 bytes.
- A request that is classified takes about 1 second longer. Later turns of the same conversation do not.
- `0g/auto` is not listed by `GET /v1/models`.
