---
updatedAt: 2026-10-28T21:09:14.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Roadmap

# Roadmap

## From the first QPU runs to a BSC launch.

9 stages, ordered by dependency rather than date. Accounts target BNB Smart Chain testnet. Token details are on the [Tokenomics](tokenomics.md) page.

| #  | Stage                       |
| -- | --------------------------- |
| 01 | Foundation (starting point) |
| 02 | Checks                      |
| 03 | Security                    |
| 04 | Identity                    |
| 05 | $NEXQ Token                 |
| 06 | Launch                      |
| 07 | Expansion                   |
| 08 | Ecosystem                   |
| 09 | Research                    |

## Stage 01 · Foundation

qproof and qentropy, with the first real QPU run (IBM) already recorded. The BSC contracts are not deployed yet.

## Stage 02 · Checks

qsim scores QPU results. A Rigetti GHZ-5 was scored on the earlier Solana deployment. The BSC contract comes next, then the Quantum Gateway.

## Stage 03 · Security

nexq Vault and nexq Wallet as ERC-4337 accounts on ML-DSA-44, then a bundler, a browser wallet and nexq Multisig.

## Stage 04 · Identity

Quantum IDs: .quantum and .pqc names with nexq Wallets, nexq Multisig and quantum proofs. Then nexq Messages with ML-KEM.

## Stage 05 · $NEXQ Token

$NEXQ as a BEP-20 on BSC, used to create vaults, register Quantum IDs and pay for nexq's quantum products. The mint is not deployed yet.

* [ ] Token details and allocation published
* [ ] Vault and multisig creation with $NEXQ
* [ ] Post-quantum token launches on BSC, for $NEXQ holders
* [ ] Revenue buyback and burn
* [ ] Oracle staking and slashing for nexq RNG providers

## Stage 06 · Launch

Building the community and launching $NEXQ.

* [ ] Community building
* [ ] BEP-20 deployment on BSC
* [ ] Launch on Flap and Four.meme. Liquidity locked for 2 years on PinkSale.
* [ ] Strategic marketing campaigns
* [ ] Listing on CoinMarketCap (CMC) and CoinGecko (CG)
* [ ] Staking $NEXQ, with rewards from nexq's quantum products

## Stage 07 · Expansion

Growing the community and putting nexq products inside other wallets and dApps.

* [ ] Expansion of the community
* [ ] Global marketing initiatives
* [ ] Wallet integrations
* [ ] Vault integrations
* [ ] dApp partnerships
* [ ] Additional plugins
* [ ] Listing on centralized exchanges (CEX)

## Stage 08 · Ecosystem

SDK, CLI, nexq Lab and partner integrations.

## Stage 09 · Research

Certified quantum randomness on BSC, and signature aggregation once the precompiles are on public testnet.

## BSC’s roadmap, and where nexq sits

[BEP-713](https://www.bnbchain.org/en/blog/bnb-chains-next-steps-in-post-quantum-security) (3 December 2026) is BSC’s four-phase plan. nexq builds on phase 0 only.

A May 2026 BSC study replaced ECDSA with ML-DSA-44 across the chain. Transactions grew from about 110 bytes to about 2.5 KB, and throughput fell about 40–50% in tests. That is why phase 0 is a precompile plus an opt-in account, not a chain-wide signature swap. Ordinary ECDSA wallets keep working. BSC says users do not need to move funds for this migration. A nexq account is a choice.

| Phase | Focus | What it means for nexq |
| --- | --- | --- |
| **0 · Verification tools** | BEP-736 precompiles. ERC-4337 accounts first. | This is the account nexq uses. ML-DSA-44 at `0x71`, SLH-DSA-SHA2-128s at `0x72`. The [11 December 2026 wallet demo](https://www.bnbchain.org/en/blog/bsc-post-quantum-wallet-demo-how-a-quantum-safe-transfer-works) already sends BNB this way. Public testnet is aimed at about January 2027. No mainnet date. |
| **1 · Network communication** | Client upgrades for node-to-node security. No hardfork. | BSC ships this. Users do nothing. nexq does not build it. |
| **2 · Opt-in keys, same address** | Register a post-quantum key on an existing account. Needs a hardfork. | [New L1 Devnet-3](https://www.bnbchain.org/en/blog/new-l1-devnet-3-is-coming-whats-new-and-migration-guidance), scheduled for 14 December 2026, is the proving ground: opt-in signing, transaction bundles, shielded tokens, and the EVM2 engine. nexq accounts do not wait for the hardfork. |
| **3 · Consensus and other proofs** | Validator votes, storage proofs, cross-chain checks. Needs a hardfork. Vote aggregation still needs research. | Not a nexq product. |

***

## Risks we're working on

What could slow us down, and how we plan to handle it.

| Risk                     | How we handle it                                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Verification cost**    | ML-DSA-44 is 10,000 gas at precompile `0x71`. A chain-wide swap was measured at about 2.5 KB per transaction and a 40–50% throughput drop. |
| **Signing UX**           | ML-DSA-44 keys must be created and used safely in the browser, with a hardened signer before real funds.    |
| **Oracle trust**         | Mitigated with staking, multiple providers, public receipts and, later, certified randomness.              |
| **QPU latency and cost** | Real hardware queues and per-second billing shape what is practical.                                       |
| **Audits**               | Security audits are required before any real funds. Auditor: {{AUDIT_FIRM}} · Report: {{AUDIT_REPORT_URL}} |
| **Legal**                | Token and prize mechanics need legal review before launch.                                                 |