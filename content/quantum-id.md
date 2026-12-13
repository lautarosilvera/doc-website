---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Quantum ID

#

**Status:** Designed for BSC testnet · **Group:** Identity & security

## A name only a post-quantum key can move.

**alice.quantum** or **alice.pqc** is a quantum-safe identity, seeded on a real quantum computer. The name is the handle. Inside it sit an ML-DSA-44 wallet, an optional multisig and the quantum proof of where the seed came from. Each ID is an ERC-721.

The name contract is **not deployed yet**. The app at [id.nexq.pro](https://id.nexq.pro/) connects a wallet on BNB Smart Chain testnet and checks a name. It does not send a mint.

| Field | Value |
| --- | --- |
| NFT | ERC-721 |
| Wallet | ERC-4337 account |
| Signature | ML-DSA-44, checked at `0x71` |
| Multisig | M-of-N ML-DSA-44 keys |
| Seed | Real QPU run |
| Proof | QPU receipt |
| Price | Set when the name contract is deployed |

## Seeded via real quantum hardware

* Every ID is seeded on a real quantum computer, through IBM Quantum or Amazon Braket.
* QPU bits are mixed with randomness from your own device, so no one else, nexq included, can compute your key.
* The QPU job is recorded with a nexq proof receipt (hashes only), linked from the ID. That receipt contract is not deployed on BSC yet.

Security comes from ML-DSA-44. The QPU gives each ID its origin and a public record of it. See [Hardware](hardware.md) and [How ML-DSA-44 works](how-falcon-512-works.md).

## What you can do with a name

| Action | How |
| --- | --- |
| Receive BNB and tokens | They land in the name's account |
| Spend | Sign with the ML-DSA-44 key. A bundler pays gas |
| Team treasury | `dao.quantum` with a 2-of-3 multisig |
| Encrypted messages | Others look up the ML-KEM key |
| Sell the name | Transfer the ERC-721 with an ML-DSA-44 signature from the current owner |

A plain ERC-721 transfer needs only ECDSA, so on Q-Day an attacker could take the name even if the wallet is safe. The name contract approves a transfer only after a valid ML-DSA-44 signature from the current owner.

## Limits

* Names resolve through the nexq app and SDK first.
* `.quantum` and `.pqc` are nexq names, not DNS.
* Gas is paid by a bundler, or by the account. The bundler's ECDSA signature cannot spend the funds.
