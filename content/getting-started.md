---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Welcome to nexq

# Overview

**Real quantum computers · Post-quantum crypto · Powered by BNB Smart Chain**

nexq builds post-quantum wallets, identities and randomness for BNB Smart Chain, powered by real quantum hardware.

![](/images/60a41397d859bcd9f18d99ecc04fc68f163749030f71d6a9b8eef091c1364fb9-nexq-logo.png)

<br />

## One quantum-safe stack for BSC

Start with a Quantum ID, keep funds in an ML-DSA-44 wallet or vault, and build on quantum randomness and checked QPU results.

| Group | Products |
| --- | --- |
| **Identity & security**: post-quantum names, wallets, vaults, multisig and messaging, built on ML-DSA-44 and ML-KEM | [Quantum ID](quantum-id.md), [nexq Wallet](nexq-wallet.md), [nexq Vault](nexq-vault.md), [nexq Multisig](nexq-multisig.md), [nexq Messages](nexq-messages.md) |
| **Quantum infrastructure**: real quantum hardware, recorded and checked on BSC | [nexq RNG](nexq-rng.md), [qsim](solana-qsim.md), [Quantum Gateway](quantum-gateway.md), [nexq Lab](nexq-lab.md) |

**Coming later:** nexq SDK, nexq scan, nexq migrate, nexq recovery, nexq drop.

## Why now: Q-Day isn't here yet. The exposure is.

Today's wallet signatures were never designed for quantum attackers, and blockchains never forget.

* **Public keys are exposed.** BSC accounts use ECDSA. A large quantum computer running Shor's algorithm breaks it. Ed25519, used on other chains, falls the same way.
* **Harvest now, decrypt later.** Blockchains are permanent and public. Exposed data can be collected today and broken once a large, error-corrected quantum computer exists.
* **Migration is slow.** A protocol change needs a hardfork, and every user must move their own funds.
* **BSC can move first.** [BEP-736](https://github.com/bnb-chain/BEPs/pull/736) adds precompiles so a smart account can check a post-quantum signature cheaply. nexq uses that: an ERC-4337 account, an ML-DSA-44 key, and precompile `0x71`. No change to ECDSA accounts that have not moved.

## How it works: QPUs do the quantum work. BSC checks it.

1. **Real quantum hardware.** Circuits and randomness run on 12 real QPUs from 6 vendors, through IBM Quantum and Amazon Braket. → [Hardware](hardware.md)
2. **Recorded and checked on BSC.** Every QPU job gets an on-chain receipt. A circuit checker scores the measured counts. Those nexq contracts are not deployed yet. The signature checks already have a home: precompile `0x71` for ML-DSA-44 and `0x72` for SLH-DSA-SHA2-128s. → [Developers](developers.md)
3. **Post-quantum for users.** Quantum IDs, ML-DSA-44 wallets, vaults and multisig, and post-quantum messaging. A bundler submits the transaction. Only the ML-DSA-44 signature can move funds. → [How ML-DSA-44 works](how-falcon-512-works.md)

## The account

| Piece | What it does |
| --- | --- |
| ML-DSA-44 | Default signature. FIPS 204. About 2.4 KB. |
| Precompile `0x71` | Verifies that signature in 10,000 gas. |
| SLH-DSA-SHA2-128s | Conservative option at precompile `0x72`, 60,000 gas, about 7.9 KB. |
| ERC-4337 account | Holds BNB and BEP-20 tokens and chooses the signature rule. |
| Bundler | Submits the bundle with ECDSA. That signature cannot spend the account. |

BSC testnet is chain id 97. Public testnet support for the precompiles is aimed at about January 2027. No mainnet date is set.

This is **phase 0** of [BEP-713](https://www.bnbchain.org/en/blog/bnb-chains-next-steps-in-post-quantum-security). Later phases upgrade node traffic, then let an existing address register a post-quantum key (first tried on New L1 Devnet-3), then replace consensus and cross-chain proofs. Ordinary ECDSA wallets keep working. A nexq account is opt-in. The phases are on the [Roadmap](roadmap.md).

## Earlier Solana deployment

Quantum jobs, Falcon-512 accounts and the Token-2022 mint were recorded on Solana. The explorer still reads that record. Those program addresses are not BSC contracts. See [Contracts and addresses](contracts-and-addresses.md).
