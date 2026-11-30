import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [    
    // SECTION 1: For beginners and non-technical users
    {
      type: 'category',
      label: 'Introduction',
      className: 'sidebar-category intro',
      items: [
        'introduction/understanding-0g',
        'introduction/vision-mission',
        'introduction/how-to-get-0g',
      ],
    },
    
    // Products: what you can use today
    {
      type: 'category',
      label: 'Products',
      className: 'sidebar-category products',
      items: [
        {
          type: 'ref',
          id: 'developer-hub/building-on-0g/compute-network/router/overview',
          label: '0G Private API',
        },
        'products/0g-app',
        'products/0gm',
        'products/iai',
        'products/ecosystem',
      ],
    },

    // SECTION 2: For developers and builders.
    // Sidebar-only grouping: doc IDs and URLs still live under developer-hub/.
    {
      type: 'category',
      label: 'Build on 0G',
      className: 'sidebar-category developer-hub',
      link: {
        type: 'doc',
        id: 'developer-hub/building-on-0g/introduction',
      },
      items: [
        'developer-hub/getting-started',
        {
          type: 'category',
          label: 'Networks',
          items: [
            {
              type: 'doc',
              id: 'developer-hub/testnet/testnet-overview',
              label: 'Testnet',
            },
            {
              type: 'doc',
              id: 'developer-hub/mainnet/mainnet-overview',
              label: 'Mainnet',
            },
          ],
        },
        {
          type: 'category',
          label: '0G Private API',
          link: {
            type: 'doc',
            id: 'developer-hub/building-on-0g/compute-network/router/overview',
          },
          items: [
            'developer-hub/building-on-0g/compute-network/router/quickstart',
            {
              type: 'doc',
              id: 'developer-hub/building-on-0g/compute-network/router/authentication',
              label: 'API Keys & Authentication',
            },
            'developer-hub/building-on-0g/compute-network/router/principles',
            'developer-hub/building-on-0g/compute-network/router/models',
            {
              type: 'category',
              label: 'Features',
              items: [
                'developer-hub/building-on-0g/compute-network/router/features/chat-completions',
                'developer-hub/building-on-0g/compute-network/router/features/image-generation',
                'developer-hub/building-on-0g/compute-network/router/features/audio',
                'developer-hub/building-on-0g/compute-network/router/features/image-inputs',
                'developer-hub/building-on-0g/compute-network/router/features/verifiable-execution',
              ],
            },
            {
              type: 'category',
              label: 'Clients & Dev Tools',
              link: {
                type: 'generated-index',
                title: 'Clients & Dev Tools',
                description:
                  'Point an existing client or coding tool at the Router — configuration only, no SDK changes.',
              },
              items: [
                'developer-hub/building-on-0g/compute-network/router/clients/agent-skill',
                'developer-hub/building-on-0g/compute-network/router/clients/0gpc-cli',
                'developer-hub/building-on-0g/compute-network/router/clients/claude-code',
              ],
            },
            'developer-hub/building-on-0g/compute-network/router/routing',
            'developer-hub/building-on-0g/compute-network/router/privacy',
            'developer-hub/building-on-0g/compute-network/router/account/deposits',
            'developer-hub/building-on-0g/compute-network/router/rate-limits',
            'developer-hub/building-on-0g/compute-network/router/errors',
            'developer-hub/building-on-0g/compute-network/router/comparison',
            'developer-hub/building-on-0g/compute-network/router/faq',
          ],
        },
        {
          type: 'category',
          label: '0G Chain',
          link: {
            type: 'doc',
            id: 'developer-hub/building-on-0g/contracts-on-0g/deploy-contracts',
          },
          items: [
            'developer-hub/building-on-0g/contracts-on-0g/deploy-contracts',
            'developer-hub/building-on-0g/contracts-on-0g/staking-interfaces',
            'developer-hub/building-on-0g/contracts-on-0g/validator-contract-functions',
            'developer-hub/building-on-0g/contracts-on-0g/token-addresses',
            {
              type: 'category',
              label: 'Precompiles',
              link: {
                type: 'doc',
                id: 'developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-overview',
              },
              items: [
                'developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-overview',
                'developer-hub/building-on-0g/contracts-on-0g/precompiles/precompiles-wrappedogbase',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: '0G Storage',
          items: [
            'developer-hub/building-on-0g/storage/sdk',
            'developer-hub/building-on-0g/storage/storage-cli',
          ],
        },
        {
          type: 'category',
          label: '0G Compute (Direct & Providers)',
          link: {
            type: 'doc',
            id: 'developer-hub/building-on-0g/compute-network/overview',
          },
          items: [
            'developer-hub/building-on-0g/compute-network/overview',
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
              items: [
                'developer-hub/building-on-0g/compute-network/inference',
                'developer-hub/building-on-0g/compute-network/account-management',
              ],
            },
            {
              type: 'doc',
              id: 'developer-hub/building-on-0g/compute-network/inference-provider',
              label: 'For Providers',
            },
          ],
        },
        {
          type: 'category',
          label: 'Agentic IDs',
          items: [
            'developer-hub/building-on-0g/agentic-id/overview',
            'developer-hub/building-on-0g/agentic-id/integration',
            'developer-hub/building-on-0g/agentic-id/erc7857',
            'developer-hub/building-on-0g/agentic-id/erc8004',
          ],
        },
      ],
    },

    // SECTION 3: Technical concepts explained simply
    {
      type: 'category',
      label: 'Concepts',
      className: 'sidebar-category concepts',
      items: [
        'concepts/chain',
        'concepts/compute',
        'concepts/storage',
        'concepts/agentic-id',
      ],
    },

    // SECTION 4: For node operators
    {
      type: 'category',
      label: 'Run a Node',
      className: 'sidebar-category run-node',
      link: {
        type: 'doc',
        id: 'run-a-node/overview',
      },
      items: [
        'run-a-node/overview',
        'run-a-node/validator-node',
        'run-a-node/migrate-geth-to-reth',
        'run-a-node/storage-node',
        'run-a-node/da-node',
        'run-a-node/archival-node',
        'run-a-node/community-docker-repo',
        {
          type: 'doc',
          id: 'node-sale/ai-alignment-node-user-guide',
          label: 'AI Alignment Node Guide',
        },
      ],
    },
    
    // SECTION 5: Resources
    {
      type: 'category',
      label: 'Resources',
      className: 'sidebar-category resources',
      link: {
        type: 'doc',
        id: 'resources/whitepaper',
      },
      items: [
        'resources/whitepaper',
        'resources/security',
        'resources/how-to-contribute',
        'resources/glossary',
        {
          type: 'link',
          label: 'Blog',
          href: 'https://0g.ai/blog',
        },
      ],
    },
    
    // SECTION 6: Archive. Retired offerings, kept for historical reference.
    // Every page here carries an "Archived" banner and a noindex tag.
    {
      type: 'category',
      label: 'Archive',
      className: 'sidebar-category archive',
      link: { type: 'doc', id: 'archive/archive-index' },
      items: [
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

    // 0G Hub link - visible only on mobile
    {
      type: 'link',
      label: '🌐 0G Hub',
      href: 'https://hub.0g.ai',
      className: 'sidebar-0g-hub-link',
    },
  ],
};

export default sidebars;