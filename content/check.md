---
updatedAt: 2026-10-28T21:09:44.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Technology

#

## Quantum circuits run on real QPUs. Results are settled on BSC.

Quantum circuits run on real QPUs, and BNB Smart Chain coordinates, pays, checks and records the results.

## Architecture: from circuit to settlement

| Layer                    | Role                                                       | Hands off         |
| ------------------------ | ---------------------------------------------------------- | ----------------- |
| Ket / Libket (Rust)      | Design circuits and simulate them on KBW                   | OpenQASM export ↓ |
| Cloud QPUs               | Real cloud quantum processors run the circuits             | Results ↓         |
| Rust oracle / relayer    | Libket, cloud QPU APIs and a BSC client; signs results     | Transactions ↓    |
| BSC contracts            | Store receipts, verify signatures, sift, compute QBER and pay out | —          |

## BSC ↔ QPU bridge: how a job flows

1. **Request.** A user or program creates a JobRequest with circuit type, parameters, shots and fee.
2. **Execute.** The relayer watches events, builds the Ket circuit and submits it to a QPU.
3. **Fulfill.** The relayer submits the result, job ID and hashes via `fulfill_job`.
4. **Settle.** The bridge stores the result and optionally calls back into the requesting program.

## Trust minimization: why you don't have to take our word

* Staked oracle operators
* Public receipts: job IDs, QASM and raw counts on Arweave / IPFS
* Verifiable jobs where possible, such as QAOA
* Multiple operators and providers XORed together for randomness
* Commit-reveal for every random value
* Simulator results always clearly labeled

## Quantum-proof custody: funds that only move with an ML-DSA-44 signature

nexq adds post-quantum custody on BSC with an ERC-4337 account. ML-DSA-44 signatures are checked by precompile `0x71`. ECDSA accounts that have not moved stay as they are.

* **Key hash.** The account stores a hash of the 1,312-byte ML-DSA-44 public key and the QPU receipt. The full key and the ~2.4 KB signature travel with the user operation.
* **Irreversible Q-Day switch.** Once the owner turns it on, an ECDSA key can no longer move funds, even if it leaks. Only an ML-DSA-44 signature, verified by precompile `0x71`, can.
* **Bundler.** A bundler pays gas and never controls funds. The signature covers the user operation hash, including the chain id and the EntryPoint, so it cannot be replayed on another chain.

See [nexq Vault](nexq-vault.md) and [nexq Wallet](nexq-wallet.md).

## What the BSC account uses

| Piece | On BSC |
| --- | --- |
| ML-DSA-44 | Default signature, FIPS 204, about 2.4 KB |
| SLH-DSA-SHA2-128s | Conservative option, FIPS 205, about 7.9 KB |
| Precompile `0x71` | Verifies ML-DSA-44 in 10,000 gas |
| Precompile `0x72` | Verifies SLH-DSA-SHA2-128s in 60,000 gas |
| ERC-4337 account | Holds funds and chooses the signature rule |
| Bundler | Submits with ECDSA and cannot spend the funds |
| BSC testnet | Chain id 97 |

## ML-DSA-44 smart account: one signature, any call

* Each ML-DSA-44 key controls an ERC-4337 account that holds BNB and BEP-20 tokens
* One ML-DSA-44 signature authorizes a call
* The signature covers the user operation hash, the chain id and the nonce
* Precompile `0x71` checks it in 10,000 gas

> **Quantum IDs:** .quantum and .pqc names, seeded via real QPUs, put an ML-DSA-44 wallet, multisig and quantum proof behind a readable name. See [Quantum ID](quantum-id.md).

## BEP-736: native post-quantum checks on BSC

BEP-736 is phase 0 of BEP-713. It adds precompiles so a smart account can verify a post-quantum signature without doing the math in bytecode. BSC testnet availability is aimed at about January 2027. No mainnet date is set. A May 2026 study that replaced ECDSA everywhere grew transactions from about 110 bytes to about 2.5 KB and cut throughput about 40–50%, which is why this phase is opt-in. Phases 1–3 (node traffic, same-address keys, consensus) are on the [Roadmap](roadmap.md). New L1 Devnet-3, scheduled for 14 December 2026, is where BSC tries the same-address key before a BSC hardfork.

| ML-DSA-44 | SLH-DSA-SHA2-128s | ML-DSA-44 signature |
| --- | --- | --- |
| 10,000 gas | 60,000 gas | ~2.4 KB |

**What it gives nexq**

* ERC-4337 accounts that call precompile `0x71`
* An irreversible Q-Day switch that drops any ECDSA path
* Quantum IDs with post-quantum multisig
* QPU receipts and a circuit scorer on BSC, once those contracts are deployed

## Quantum stack: built on Ket

* **Ket.** A Python-embedded quantum language with the Libket Rust runtime and the KBW simulator for CPU and GPU. Exports OpenQASM.
* **Rust-native oracle.** The oracle uses Libket directly, with a shared `nexq-types` crate for formats, IDs and hashing used by both oracle and programs.
* **Real hardware.** 12 QPUs from 6 vendors through IBM Quantum and Amazon Braket. Randomness is batched into one job with many shots. See [Hardware](hardware.md).