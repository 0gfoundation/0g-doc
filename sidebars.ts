import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

// One sidebar per top-navigation tab (see `navbar.items` in docusaurus.config.ts):
//   Build, 0G Chain, Run a Node, Resources.
// The tab picks the area, the sidebar lists only that area's pages, and each
// page appears exactly once. Docs for the 0G Private API, the 0G App and 0GM
// models live in the separate 0G Labs docs.
//
// Top-level groups are plain section headings (`collapsible: false`); only
// nested groups collapse.
const section = (label: string, items: any[]) => ({
  type: 'category' as const,
  label,
  collapsible: false,
  className: 'sidebar-section',
  items,
});

const sidebars: SidebarsConfig = {
  // Tab 1: storage, compute and Agent DNA.
  build: [
    section('Get Started', [
      { type: 'doc', id: 'introduction/understanding-0g', label: 'What is 0G' },
      'developer-hub/building-on-0g/introduction',
      'developer-hub/getting-started',
    ]),
    section('Concepts', ['concepts/chain', 'concepts/storage', 'concepts/compute', 'concepts/agent-dna']),
    section('0G Storage', ['developer-hub/building-on-0g/storage/sdk', 'developer-hub/building-on-0g/storage/storage-cli']),
    section('0G Compute', [
      'developer-hub/building-on-0g/compute-network/overview',
      { type: 'doc', id: 'developer-hub/building-on-0g/compute-network/router/comparison', label: 'Private API vs Direct' },
      {
        type: 'category',
        label: 'Direct',
        link: {
          type: 'generated-index',
          title: 'Direct Integration',
          description:
            'Integrate with 0G Compute directly via the @0gfoundation/0g-compute-ts-sdk SDK, backed by the shared per-provider account system.',
          slug: '/developer-hub/building-on-0g/compute-network/direct',
        },
        items: ['developer-hub/building-on-0g/compute-network/inference', 'developer-hub/building-on-0g/compute-network/account-management'],
      },
      { type: 'doc', id: 'developer-hub/building-on-0g/compute-network/inference-provider', label: 'For Providers' },
    ]),
    section('Agent DNA', [
      'developer-hub/building-on-0g/agent-dna/overview',
      'developer-hub/building-on-0g/agent-dna/integration',
      'developer-hub/building-on-0g/agent-dna/cli',
      'developer-hub/building-on-0g/agent-dna/erc7857',
      'developer-hub/building-on-0g/agent-dna/erc8004',
      'developer-hub/building-on-0g/agent-dna/security-and-proofs',
    ]),
  ],

  // Tab 2: the chain itself.
  chain: [
    section('Networks', [
      { type: 'doc', id: 'developer-hub/mainnet/mainnet-overview', label: 'Mainnet' },
      { type: 'doc', id: 'developer-hub/testnet/testnet-overview', label: 'Testnet' },
    ]),
    section('Smart Contracts', [
      'developer-hub/building-on-0g/contracts-on-0g/deploy-contracts',
      'developer-hub/building-on-0g/contracts-on-0g/staking-interfaces',
      'developer-hub/building-on-0g/contracts-on-0g/validator-contract-functions',
      {
        type: 'category',
        label: 'Precompiles',
        items: [
          'developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-overview',
          'developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-wrappedogbase',
        ],
      },
    ]),
    section('Tokens', [
      'developer-hub/building-on-0g/contracts-on-0g/token-addresses',
      'introduction/how-to-get-0g',
      'products/iai',
    ]),
  ],

  // Tab 3: node operators.
  nodes: [
    section('Run a Node', [
      'run-a-node/overview',
      'run-a-node/validator-node',
      'run-a-node/migrate-geth-to-reth',
      'run-a-node/storage-node',
      'run-a-node/archival-node',
      'run-a-node/community-docker-repo',
      { type: 'doc', id: 'node-sale/ai-alignment-node-user-guide', label: 'AI Alignment Node Guide' },
    ]),
  ],

  // Tab 4: company, reference and retired material.
  resources: [
    section('About 0G', ['introduction/vision-mission', 'resources/whitepaper', 'resources/security']),
    section('Reference', [
      'resources/glossary',
      'resources/how-to-contribute',
      { type: 'link', label: 'Blog', href: 'https://0g.ai/blog' },
    ]),

    // Archive. Retired offerings, kept for historical reference.
    // Every page here carries an "Archived" banner and a noindex tag.
    {
      type: 'category',
      label: 'Archive',
      items: [
        'archive/archive-index',
        {
          type: 'category',
          label: 'AI Alignment Node Sale',
          items: [
            'archive/node-sale/node-sale-index',
            'archive/node-sale/intro/intro',
            'archive/node-sale/intro/node-holder-benefits',
            'archive/node-sale/intro/sale-structure',
            'archive/node-sale/intro/eligibility',
            'archive/node-sale/details/kyc-verification',
            'archive/node-sale/details/purchasing-nodes',
            'archive/node-sale/details/incentives-and-rewards',
            'archive/node-sale/details/compliance-and-regulatory',
            'archive/node-sale/faq/faq',
            'archive/node-sale/disclaimer',
            'archive/concepts/ai-alignment',
          ],
        },
        {
          type: 'category',
          label: '0G DA',
          items: [
            'archive/concepts/da',
            'archive/developer-hub/building-on-0g/da-integration',
            'archive/developer-hub/building-on-0g/da-deep-dive',
            'archive/run-a-node/da-node',
            'archive/developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-dasigners',
            'archive/developer-hub/building-on-0g/rollups-and-appchains/op-stack-on-0g-da',
            'archive/developer-hub/building-on-0g/rollups-and-appchains/arbitrum-nitro-on-0g-da',
            'archive/developer-hub/building-on-0g/rollup-as-a-service/caldera-on-0g-da',
            'archive/developer-hub/building-on-0g/avs/eigenlayer-avs-on-0g-da',
            'archive/developer-hub/building-on-0g/avs/babylon-avs-on-0g-da',
          ],
        },
        {
          type: 'category',
          label: 'Fine-tuning',
          items: [
            'archive/developer-hub/building-on-0g/compute-network/fine-tuning',
            'archive/developer-hub/building-on-0g/compute-network/fine-tuning-provider',
          ],
        },
        {
          type: 'category',
          label: 'Other',
          items: [
            'archive/concepts/depin',
            'archive/developer-hub/building-on-0g/indexing/goldsky',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
