---
updatedAt: 2026-10-30T17:55:03.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Tokenomics

<br />

## $NEXQ

The token of the nexq ecosystem: a BEP-20 on BNB Smart Chain with a fixed supply of 1 billion, used across nexq's quantum products.

The BSC mint is **not deployed**. The site shows "Coming soon" until a `0x` address is placed in `backend/ca.txt`.

The previous Solana Token-2022 mint was `HuNvBLyLx2CTyGpYcm7f1xSNnzWQVsy6hU9N7NY4pump`. That is not the BSC token.

## Details

| Field        | Value                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Token name   | nexq                                                                                                                                                               |
| Symbol       | $NEXQ                                                                                                                                                              |
| Chain        | BNB Smart Chain (BEP-20)                                                                                                                                           |
| Total supply | 1,000,000,000                                                                                                                                                      |
| Decimals     | 6                                                                                                                                                                  |
| Pool fee     | 2%                                                                                                                                                                 |
| **LP lock**  | **2 years on [PinkSale](https://www.pinksale.finance) once the pool exists.** |
| **Vesting**  | **Linear unlocks after TGE on [PinkSale](https://www.pinksale.finance), per the allocation table below.** |
| Mint address | Not deployed                                                                                                                                                       |

## Where $NEXQ launches

The BEP-20 is not deployed, so nothing is listed yet. The launch venues are [Flap](https://flap.sh) and [Four.meme](https://four.meme). Liquidity is locked for 2 years on [PinkSale](https://www.pinksale.finance).

## Allocation: 1,000,000,000 $NEXQ

| Share    | Tokens            | TGE  | Vesting                                       |
| -------- | ----------------- | ---- | --------------------------------------------- |
| 15%      | 150,000,000       | 100% | Airdropped before launch                      |
| 10%      | 100,000,000       | 25%  | 6 months linear                               |
| 12%      | 120,000,000       | 0%   | 6 months linear                               |
| 10%      | 100,000,000       | 100% | In pool (LP locked for 2 years on PinkSale) |
| 15%      | 150,000,000       | 100% | Burned at TGE                                 |
| 10%      | 100,000,000       | 25%  | 10 months linear                              |
| 10%      | 100,000,000       | 50%  | 6 months linear, weekly                       |
| 10%      | 100,000,000       | 0%   | 12 months linear, monthly                     |
| 8%       | 80,000,000        | 0%   | 6 months linear, weekly                       |
| **100%** | **1,000,000,000** |      |                                               |

## $NEXQ token use cases

$NEXQ runs through every nexq product: creating vaults, launching tokens, registering Quantum IDs and paying for QPU jobs.

| Use case                          | Product                                                                   | What it does                                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Create vaults**                 | [nexq Vault](nexq-vault.md) · [nexq Multisig](nexq-multisig.md)   | Opening an ML-DSA-44 vault or a post-quantum multisig treasury uses $NEXQ.                                                 |
| **Post-quantum token launches**   | Launches                                                                  | Launch new BEP-20 tokens with their mint and treasury held in a nexq Vault. Projects need to hold $NEXQ to launch.         |
| **Buyback and burn**              | [All products](products/README.md)                                        | A share of revenue from nexq's quantum products buys back $NEXQ and burns it.                                             |
| **Quantum IDs**                   | [Quantum ID](products/quantum-id.md)                                      | Register and renew .quantum and .pqc names, each seeded via a real QPU.                                                   |
| **Run QPU jobs**                  | [Quantum Gateway](quantum-gateway.md)                                    | Pay for circuits on real quantum computers, with results checked on BSC by qsim.                                          |
| **Oracle staking**                | [nexq RNG](products/rng.md)                                               | Randomness providers stake $NEXQ as collateral and can be slashed for bad or missing reveals.                             |
| **Staking**                       | $NEXQ                                                                     | Stake $NEXQ and earn rewards from nexq's quantum products.                                                                |
| **Wallet and messaging features** | [nexq Wallet](nexq-wallet.md) · [nexq Messages](nexq-messages.md) | Lower fees on bundler-paid ML-DSA-44 transactions and post-quantum messaging for holders.                                 |

| Parameter                         | Value                          |
| --------------------------------- | ------------------------------ |
| Minimum $NEXQ to launch a token   | {{LAUNCH_HOLDING_REQUIREMENT}} |
| Revenue share to buyback and burn | {{BUYBACK_SHARE}}              |
| Staking rewards                   | {{STAKING_APY}}                |

## How $NEXQ comes to market

Launch on Flap and Four.meme, lock liquidity for 2 years on PinkSale, then CMC and CoinGecko listings and staking. The mint is not deployed, so none of that is live. The full plan is on the [roadmap](roadmap.md).

<br />