---
updatedAt: 2026-10-28T21:10:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Welcome to nexq

# Overview

**Real quantum computers · Post-quantum crypto · Powered by Solana**

nexq builds post-quantum wallets, identities and randomness for Solana, powered by real quantum hardware.

![](/images/60a41397d859bcd9f18d99ecc04fc68f163749030f71d6a9b8eef091c1364fb9-nexq-logo.png)

<br />

## One quantum-safe stack for Solana

Start with a Quantum ID, keep funds in a Falcon-512 wallet or vault, and build on quantum randomness and checked QPU results.

| Group                                                                                                                | Products                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Identity & security**: post-quantum names, wallets, vaults, multisig and messaging, built on Falcon-512 and ML-KEM | [Quantum ID](products/quantum-id.md), [nexq Wallet](products/wallet.md), [nexq Vault](products/vault.md), [nexq Multisig](products/multisig.md), [nexq Messages](products/messages.md) |
| **Quantum infrastructure**: real quantum hardware, recorded and checked on Solana                                    | [nexq RNG](products/rng.md), [solana-qsim](products/qsim.md), [Quantum Gateway](products/gateway.md), [nexq Lab](products/lab.md)                                                      |

**Coming later:** nexq SDK, nexq scan, nexq migrate, nexq recovery, nexq drop. See [Products](products/README.md#coming-later).

## Why now: Q-Day isn't here yet. The exposure is.

Today's wallet signatures were never designed for quantum attackers, and blockchains never forget.

* **Public keys are exposed.** Today's wallet keys (Ed25519, ECDSA) are visible on-chain, and Shor's algorithm on a large quantum computer breaks both.
* **Harvest now, decrypt later.** Blockchains are permanent and public. Exposed data can be collected today and broken once a large, error-corrected quantum computer exists.
* **Migration is slow.** Decentralized upgrades need consensus, and every user must move their own funds. Dormant and lost coins can never migrate.
* **Solana can move first.** nexq brings post-quantum protection to Solana today: Falcon-512 vaults, wallets and Quantum IDs checked on-chain, with no protocol change needed.

## How it works: QPUs do the quantum work. Solana checks it.

1. **Real quantum hardware.** Circuits and randomness run on 12 real QPUs from 6 vendors, through IBM Quantum and Amazon Braket. → [Hardware](hardware.md)
2. **Recorded and checked on Solana.** Every QPU job gets an on-chain receipt, and results are scored by a circuit simulator running inside a Solana program. Programs live on devnet: `qproof`, `qentropy`, `qpt`, `qsim`. → [Developers](developers.md)
3. **Post-quantum for users.** Quantum IDs, Falcon-512 wallets, vaults and multisig, and post-quantum messaging. → [Products](products/README.md)

## The Quantum Eco

<br />

| Topic    | Product    |
| -------- | ---------- |
| Main     | nexq RNG   |
| Vault    | nexq Vault |
| Messages | Quantum ID |
| Lab      | nexq Lab   |

## nexq explorer

Every quantum job, on-chain. Browse QPU job receipts, randomness and on-chain checks on Solana at **<https://explorer.nexq.pro>**.

![](/images/e2ebaa0dbd8ddc8b853f333e42ec48b006562b428c004c61c06668e0e65dfb62-image_-_2026-10-28T165540.205.png)