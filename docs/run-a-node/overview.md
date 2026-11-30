---
sidebar_position: 1
description: "Overview of running nodes on the 0G network — validator, storage, DA, and archival nodes. Earn rewards by securing the network."
title: Running a 0G Node
sidebar_label: Overview
---

# Running a 0G Node
---
Want to become an active participant in the 0G network and earn rewards while you're at it? 👇

Each node type plays a crucial role in maintaining the 0G network's functionality, from transaction validation to data storage and retrieval. Here, we'll introduce you to the various types of nodes you can run, each contributing to the network's health and security.

## What Nodes Can I Run?

### Validator Nodes
The guardians of the network, validator nodes are responsible for verifying transactions, ensuring consensus, and maintaining the blockchain. They're essential for keeping the 0G blockchain secure and running smoothly.

### Storage Nodes
Unlike Validator Nodes that focus on securing the blockchain itself, Storage Nodes focus on managing and serving data. They are the backbone of the network's data storage capabilities, ensuring persistence and availability for long-term data storage (e.g., training datasets, large AI models). By running a storage node, you'll contribute to the decentralized storage of 0G data, making it accessible and resilient.

### DA Nodes
DA Nodes verify, sign and store encoded blob data for the chain's data availability layer. 0G no longer offers data availability as a product for builders, but the layer still runs and operators can still run DA nodes.

### Archival Nodes
Archival Nodes maintain complete historical blockchain data and state, providing comprehensive access to the network's entire history. These nodes are essential for applications requiring historical data analysis, compliance, and serving as reliable backups for the network's complete transaction history.

## Why Run a Node?

Running a node isn't just about supporting the network; it's also a way to earn rewards for your contribution. By actively participating in the 0G ecosystem, you'll be eligible to receive rewards that incentivize your efforts.

### Ready to Dive In?

We've made it easy to get started. The table below outlines the hardware requirements for each type of node, so you can choose the one that best suits your setup. Once you're ready, head over to the 0G documentation for detailed instructions on how to set up and run your chosen node.

| Node Type | Description | Memory | CPU | Disk | Bandwidth |
|-----------|-------------|--------|-----|------|-----------|
| Validator Node | Validates transactions and maintains network consensus | 64 GB | 8 cores | 1 TB NVME SSD (4 TB on Testnet) | 100 MBps |
| Storage Node | Stores data within the 0g network | 16 GB | 4 cores | 500GB / 1T NVME SSD | 500 MBps |
| Storage KV | Handles key-value storage operations | 4 GB | 2 cores | Matches KV streams size | - |
| DA Node | Performs blob data verification, signing, and storage | 16 GB | 8 cores | 1 TB NVME SSD | 100 MBps |

### Next Steps
Ready to set up your node? Check out our detailed guides:

- [Validator Node Setup Guide](validator-node.md)
- [Storage Node Setup Guide](storage-node.md)
- [DA Node Setup Guide](da-node.md)
- [Archival Node Setup Guide](archival-node.md)
