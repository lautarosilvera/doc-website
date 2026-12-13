---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# nexq Wallet

#

**Status:** Designed for BSC testnet · **Group:** Identity & security

## One ML-DSA-44 signature, any call.

nexq Wallet is an ERC-4337 account on BNB Smart Chain controlled by an ML-DSA-44 key. It holds BNB and BEP-20 tokens. One ML-DSA-44 signature authorizes a call. A bundler submits it and pays gas.

The account contract is **not deployed yet**.

## How it works

* **Bound to the user operation.** The key signs the hash from `EntryPoint.getUserOpHash`. That covers the call, the gas fields, the chain id and the EntryPoint. Changing any of them after signing makes the signature invalid.
* **Checked by the chain.** The account accepts the operation only when the supplied public key matches the stored hash and precompile `0x71` returns `1`. The nonce stops a replay.
* **The bundler cannot spend.** Its ECDSA signature only submits the bundle.

## Verification cost

| Check | Cost | Size |
| --- | --- | --- |
| ML-DSA-44 verify (`0x71`) | 10,000 gas | Signature about 2.4 KB |
| SLH-DSA-SHA2-128s verify (`0x72`) | 60,000 gas | Signature about 7.9 KB |
| Public key on-chain | A hash | Full key is 1,312 bytes and travels with the operation |

The bundler has to allow a user operation large enough for a 2.4 KB signature. SLH-DSA needs a higher limit.

## What the BNB Chain demo already shows

The [post-quantum wallet demo](https://www.bnbchain.org/en/blog/bsc-post-quantum-wallet-demo-how-a-quantum-safe-transfer-works) does this on a BSC node with the precompiles:

* The keypair is generated locally. The private key stays in the browser.
* The address is predicted with CREATE2, then funded.
* The first user operation deploys the account and proves the signature.
* A later user operation sends value. Only the ML-DSA-44 signature can do that.

nexq's own factory is not deployed. When it is, the address will be published on [Contracts and addresses](contracts-and-addresses.md).
