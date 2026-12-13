---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Contracts and addresses

#

nexq settles on **BNB Smart Chain testnet** (chain id 97). This page lists what exists today and what does not. Nothing here is an invented contract address.

## Network

| What | Value |
| --- | --- |
| Chain | BNB Smart Chain testnet |
| Chain id | 97 |
| RPC | `https://bsc-testnet.publicnode.com` |
| Explorer | [testnet.bscscan.com](https://testnet.bscscan.com) |

## Signature precompiles

These addresses are in BEP-736 and in the BNB Chain post-quantum wallet demo. A contract calls them like any other contract. They run in the client.

| Precompile | Algorithm | Address | Gas |
| --- | --- | --- | --- |
| ML-DSA-44 verify | FIPS 204 | `0x0000000000000000000000000000000000000071` | 10,000 |
| SLH-DSA-SHA2-128s verify | FIPS 205 | `0x0000000000000000000000000000000000000072` | 60,000 |

Public testnet availability is aimed at about January 2027. No mainnet activation date is set.

## $NEXQ

BEP-20 on BSC testnet. 6 decimals. Fixed supply of 1,000,000,000. **Deployed** at `0x4c3a82133BB587Ee179060eA9dc0b379639AAF1D`. The same line is in `backend/ca.txt`.

The previous Solana Token-2022 mint was `HuNvBLyLx2CTyGpYcm7f1xSNnzWQVsy6hU9N7NY4pump`. That is not the BSC token.

## nexq contracts

Source is in `contracts/`. These addresses are the BSC testnet deploy, chain id 97. A local Anvil deploy is not one of these addresses.

| Contract | What it does | Address |
| --- | --- | --- |
| EntryPoint v0.7 | The canonical ERC-4337 entry point already on BSC testnet. | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` |
| Sender creator | The only caller allowed to deploy a nexq account. | `0xEFC2c1444eBCC4Db75e7613d20C6a62fF67A167C` |
| PQ account factory | CREATE2 factory. `NexqAccountFactory`. Each account address is per key. | `0x44db53C69356201867B36DCF46d6C925AB012945` |
| `qproof` | QPU job receipts (hashes only). `QProof`. | `0xa8Ce258FBf6B14115fAd9719A860868e207952d5` |
| `qentropy` | Quantum-seeded commit-reveal randomness. `QEntropy`. | `0xd9A45426266B91Aa23dD20e6c4B012c733e84AF1` |
| `qsim` | Scores QPU counts. Clifford+T up to 8 qubits. Rotation gates still revert. | `0x90946cd651F23638d2AE46C5FFBc195d31bec269` |
| `$NEXQ` | BEP-20, 6 decimals, fixed supply. `NexqToken`. | `0x4c3a82133BB587Ee179060eA9dc0b379639AAF1D` |
| Name registry | `.quantum` and `.pqc` names. 1 NEXQ to register. `QuantumNames`. | `0x72ea323E26269373aA1d751657429499F5A1d607` |
| Testnet drip | One claim of 10 NEXQ per address. `NexqDrip`. | `0xdb872F31454BD17B058272844743B3047EC53DEc` |

## Earlier Solana deployment

These accounts are on Solana. They are not BSC contracts. The explorer reads BSC testnet.

| Program | Address |
| --- | --- |
| `quantum_names` | `CCuS2SxmNs5sK3yM2PHPY8vSEwrxngRjesndJNQGgEVD` |
| `qpt` | `E4cwdChwHz3bqfeLUdJcRnPSsgKBEz7mwov1qCHgEmsK` |
| `qproof` | `6pxqWGoxSRBwmL6GJie9BD43HGe3ybFu9xmJQ24TvcXB` |
| `qentropy` | `FZXp8BVcsPZcE6ZP4wCYouMsupGEGKSZFwNfzNaoiQmm` |
| `qsim` | `6sHufVFfaMwxPuDKxBuV8qZqNot8bJNgtFKhZKXHdhSw` |

`GET /programs` returns the same list under `previousChain`.
