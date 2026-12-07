---
id: cli
title: Agent DNA CLI
sidebar_label: CLI
sidebar_position: 3
description: "Install and use the 0g-agentdna CLI: the interactive manager, one-shot commands with --json, environment variables and troubleshooting."
---

# Agent DNA CLI

The `0g-agentdna` command ships inside the SDK package, so there is nothing separate to install. This page matches CLI **0.5.x**, verified 2026-12-05. The full reference is [`docs/cli-reference.md`](https://github.com/0gfoundation/0g-agentic-id/blob/main/docs/cli-reference.md) in the protocol repo.

## Install

You need **Node.js 18 or later**; 22 is recommended.

```bash
npm install -g @0gfoundation/0g-agentdna
```

## Two shapes

| Shape | How to run it | Use it for |
|---|---|---|
| **Interactive manager** | `0g-agentdna` with no arguments | Deploying, chatting and managing agents by hand |
| **One-shot commands** | `0g-agentdna <command>` | Diagnostics and automation. All support `--json` |

A decimal argument is an `agentId` and a `0x…` argument is a `sealId`. Either one opens that agent's session:

```bash
0g-agentdna 286
```

## One-shot commands

| Command | What it does |
|---|---|
| `doctor` | Checks every deploy prerequisite and prints a fix for each failure |
| `ack` | Acknowledges the TEE trust root. `deploy`, `start` and `reset` do this for you, so you rarely run it yourself |
| `status <agent>` | One agent's phase, IDs and failure reason |
| `list` | Lists deployments. `--mine` restricts to your own; `--phase` filters by phase |
| `settings <agent> [k=v …]` | Reads or changes the agent's provider, model and thinking level |
| `cred <agent> …` | Manages the credentials the agent can use |
| `providers` | Lists the inference providers the attestor supports |
| `releases` | Shows release notes and which of your agents need a reset |
| `update` | Updates the CLI to the latest version |

With `--json`, stdout carries exactly one `{ok, data | error}` envelope and all progress goes to stderr.

## Manager commands

Inside the interactive manager you also have `login`, `whoami`, `deploy`, `use`, `hello`, `call`, `rate`, `start`, `stop`, `reset`, `retry`, `clone`, `transfer`, `balance`, `deposit` and `withdraw`.

## Environment variables

Environment variables override the saved configuration.

| Variable | Purpose |
|---|---|
| `AGENTIC_ATTESTOR_URL` | The attestor URL. Required unless `login` saved one. Mainnet: `https://agentdna.0g.ai`. Testnet: `https://agentdna-testnet.0g.ai` |
| `AGENTIC_PRIVATE_KEY` | The owner key. Without it the CLI is read-only |
| `AGENTDNA_API_KEY_PROVIDER` and `AGENTDNA_API_KEY` | Set together: the inference key used for deploy and reset with that provider |
| `AGENTIC_RPC_URL` | Overrides the RPC the attestor advertises |

Saved configuration lives in `~/.config/0g-agentdna/`.

## Changing an agent's model or provider

Add a provider key with `login <provider>`, change the setting, then reset the agent:

```bash
0g-agentdna settings 286 provider=openai model=<model>
```

```text
reset 286
```

## Troubleshooting

Start with `doctor`. Every failing check prints a one-line remedy.

| Exit code | Meaning |
|---|---|
| 0 | Success |
| 2 | Usage error (unknown command, bad flag, agent not found) |
| 3 | A fixable precondition. Read `error.remedy`, fix it and retry |
| 4 | Timeout |
| 5 | Auth |

Use `0g-agentdna releases` for version information and migration deadlines.
