---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Developers

#

**Status:** SDK in development

## Add quantum randomness and quantum-safe custody to any dApp.

TypeScript packages for randomness, vaults, PQ accounts and post-quantum messaging. The API below shows the intended shape and may change.

## Network

| Field | Value |
| --- | --- |
| Chain | BNB Smart Chain testnet |
| Chain id | 97 |
| RPC | `https://bsc-testnet.publicnode.com` |
| Explorer | [testnet.bscscan.com](https://testnet.bscscan.com) |
| Faucet | [BNB Chain testnet faucet](https://www.bnbchain.org/en/testnet-faucet) |

## SDK packages

| Package | Purpose |
| --- | --- |
| `@nexq/core` | PQC primitives: ML-DSA-44, SLH-DSA, ML-KEM |
| `@nexq/rng` | Request and check quantum randomness on BSC |
| `@nexq/vault` | ML-DSA-44 vaults and ERC-4337 accounts on BSC |
| `@nexq/account` | ERC-4337 accounts that call precompile `0x71` |
| `@nexq/proof` | Read and check QuantumJob records |
| `@nexq/kem` | ML-KEM encrypted messaging and files |
| `@nexq/quantum` | Ket bridge to cloud QPUs |
| `nexq-qsim` | Rust reference for the circuit scorer |

## TypeScript: intended API

```ts
const bb = new Nexq({ chainId: 97 });
const r = await bb.rng.request({ bytes: 32 });          // value + proof.jobId
const account = await bb.account.create({ scheme: "ML-DSA-44" });
await account.transfer({ to, amount });                 // ML-DSA-44 signature, bundler submits
const msg = await bb.kem.encrypt(recipientPubKey, "hello");
```

## What the chain already specifies

BEP-736 adds two precompiles. nexq accounts call them. Invalid input returns 0. A result of 1 is the only accept.

| Name | Algorithm | Address | Gas |
| --- | --- | --- | --- |
| `MLDSA44VERIFY` | ML-DSA-44 (FIPS 204) | `0x71` | 10,000 |
| `SLHDSASHA2128SVERIFY` | SLH-DSA-SHA2-128s (FIPS 205) | `0x72` | 60,000 |

The account stores a hash of the public key. The full key and the signature travel with the user operation. The signed hash comes from `EntryPoint.getUserOpHash` and covers the call, the gas fields, the chain id and the EntryPoint.

Reference demo from BNB Chain: [erc4337-pqc-wallet-demo](https://github.com/bnb-chain/erc4337-pqc-wallet-demo). The [11 December 2026 write-up](https://www.bnbchain.org/en/blog/bsc-post-quantum-wallet-demo-how-a-quantum-safe-transfer-works) is the flow: the key stays in the browser, the account stores a hash, the bundler’s ECDSA signature only submits, and precompile `0x71` is what can move funds.

A May 2026 BSC study replaced ECDSA with ML-DSA-44 for every transaction. Size went from about 110 bytes to about 2.5 KB, and throughput fell about 40–50%. nexq does not do that. Phase 0 of BEP-713 checks the signature in a precompile, and only for accounts that opt in. Phases 1–3 (node traffic, same-address keys, consensus) are BSC protocol work. See [Roadmap](roadmap.md).

## nexq contracts

The Solidity sources are in `contracts/`. They compile and the Foundry tests pass. They are not deployed. `GET /programs` on the backend returns `address: null` for them. Build and deploy steps are in `contracts/BUILD.md`. Rotation gates in `qsim` still revert and the Rust crate remains the reference for those.

| Contract | What it does |
| --- | --- |
| `pq-account` | ERC-4337 account. ML-DSA-44 authorizes spends. |
| `qproof` | QPU job receipts: job id hash, backend, circuit hash, result hash. |
| `qentropy` | Commit-reveal randomness seeded by QPU measurements. |
| `qsim` | Scores a QPU's counts against the circuit. |

The Rust simulator in `program/` is the reference for `qsim`. It is not a BSC contract. An on-chain simulator is a classical circuit simulator. It checks small QPU results. It does not prove quantum advantage.

## Earlier Solana programs

The Solana deployment (`qproof`, `qentropy`, `qpt`, `qsim`, `quantum_names`) stays in `previousChain` on `GET /programs`. Do not deploy those addresses on BSC. They are base58 Solana program ids.
