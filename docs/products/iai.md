---
id: iai
title: iAI
description: "iAI (Infinite AI) is a token on 0G, issued by Upsteak. Staked iAI unlocks daily compute credits for the 0G Private API and the 0G App."
keywords: [iAI, Infinite AI, a0G, Ascend, compute credits, Upsteak]
---

# iAI

iAI (Infinite AI) is a token on 0G Mainnet. Staking it unlocks daily compute credits that you can spend on the [0G Private API](/developer-hub/building-on-0g/compute-network/router/overview) and in the [0G App](./0g-app). iAI is issued by Upsteak, and the application is at **[iai.finance](https://iai.finance)**.

:::note
This page describes how iAI works. It is not financial advice, and nothing here is a recommendation to acquire any token.
:::

## How it works

1. **Stake 0G for a0G.** [Ascend](https://ascend.finance) stakes your 0G and returns a0G.
2. **Lock a0G to mint iAI.** The a0G is pledged as collateral and locked in a contract. It is not spent. The mint price rises as more iAI is minted.
3. **Stake iAI.** Staked iAI unlocks a daily allowance of compute credits.
4. **Spend the credits** on the Private API and in the 0G App.

## Credits

- Credits refresh at 00:00 UTC each day.
- Unused credits expire. They do not carry over to the next day.
- After you unstake iAI, credits stop renewing from 00:00 UTC that day.
- There is a minimum of $0.01 of daily credit, which keeps dust amounts out of the credit system.

The current credit rate per staked iAI is shown on [iai.finance](https://iai.finance).

## Getting your 0G back

1. Unstake iAI, wait through the one-day cooldown, then withdraw it.
2. Return the iAI to release the a0G you locked. Only the wallet that minted the iAI can redeem its collateral this way.
3. Redeem a0G for 0G. This is subject to a window of up to 22 days.

## What is a0G?

a0G is Ascend's liquid staking receipt for 0G: an ERC-4626 vault share that accrues staking yield while held. Locking a0G mints iAI, and burning iAI releases it. a0G can be redeemed for 0G subject to a 22-day window.

## Contract addresses

All on 0G Mainnet (chain ID 16661).

| Contract | Address |
|---|---|
| iAI token | [`0xc77FBd3824cc68e612b26114D176879aDdc29463`](https://chainscan.0g.ai/address/0xc77FBd3824cc68e612b26114D176879aDdc29463) |
| a0G token | [`0x4B3c2f55fa67679b382c979A082Df1B32079B4cB`](https://chainscan.0g.ai/address/0x4B3c2f55fa67679b382c979A082Df1B32079B4cB) |
| IAIVault | [`0x94A5D41dfAE4f2ee7C61A80F33a5085C8c252c70`](https://chainscan.0g.ai/address/0x94A5D41dfAE4f2ee7C61A80F33a5085C8c252c70) |
| MintCurve | [`0x2997721e86d33342d68c6585c9c76C378ad41F7c`](https://chainscan.0g.ai/address/0x2997721e86d33342d68c6585c9c76C378ad41F7c) |
| CreditRegistry | [`0xf15354ADb2AC3EDB40D6A7D9a139D30Be314c48F`](https://chainscan.0g.ai/address/0xf15354ADb2AC3EDB40D6A7D9a139D30Be314c48F) |

Any other contract claiming to be iAI or a0G is not official. See also [0G Token Addresses](/developer-hub/building-on-0g/contracts-on-0g/token-addresses).
