---
updatedAt: 2026-11-02T07:54:16.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# How Falcon-512 works

<br />

This page explains why Quantum IDs use Falcon-512 instead of the keys normal Solana wallets use, and where the quantum computer comes in.

## The problem: today's wallet keys and quantum computers

Every Solana wallet (Phantom, Solflare, Backpack…) uses **Ed25519** keys. Your wallet address *is* your public key, so it's visible to everyone, all the time.

Ed25519 is safe against today's computers. A large enough quantum computer running **Shor's algorithm** could work out a private key from its public key, though. Then anyone could sign for that wallet. The day this becomes possible is often called **Q-Day**. Nobody knows when it will come, but once it does, every address that has ever been used is exposed at once.

## The answer: post-quantum signatures

**Falcon** is a digital signature scheme designed to stay secure against quantum computers. It was chosen by NIST, the US standards institute, in its post-quantum cryptography competition, and NIST is standardizing it as **FN-DSA**.

Instead of elliptic curves, Falcon is built on **lattices**: grids of points in hundreds of dimensions. Signing means finding a short vector close to a target point, which is easy with the secret key and, as far as anyone knows, infeasible without it, for normal and quantum computers alike. Shor's algorithm doesn't help against it.

**Falcon-512** is the version Quantum IDs use. It targets NIST's security level 1, comparable to AES-128.

## Ed25519 vs Falcon-512

|                                  | Ed25519                                                  | Falcon-512                                            |
| -------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| Used by                          | Every normal Solana wallet: Phantom, Solflare, Backpack… | Quantum ID wallets and your Quantum Vault             |
| Built on                         | Elliptic curves (Curve25519)                             | Lattices (NTRU lattices)                              |
| Public key                       | 32 bytes (your wallet address)                           | 897 bytes, stored once on Solana                      |
| Secret key                       | 32 bytes                                                 | 1,281 bytes                                           |
| Signature                        | 64 bytes                                                 | Up to 666 bytes                                       |
| Standard                         | RFC 8032 (2017)                                          | Chosen by NIST in 2022, being standardized as FN-DSA  |
| Against a large quantum computer | Broken by Shor's algorithm                               | No known attack                                       |
| Checked on Solana                | By every validator, for every transaction                | By the qpt program, for each Falcon action            |
| Key made from                    | Your wallet app's randomness                             | Quantum-computer randomness mixed with your browser's |
| Job in Quantum IDs               | Pays fees and holds the ID NFTs                          | Controls the funds in ID wallets and the Vault        |

### Why Falcon fits Solana

Post-quantum signatures are much bigger than Ed25519 signatures, and a Solana transaction is limited to 1,232 bytes. Of the schemes NIST picked, Falcon has the smallest signatures, so one fits in a single transaction with room to spare.

Your 897-byte public key is stored once on Solana, when you activate your key. After that, each transaction only carries the signature.

## How Quantum IDs use Falcon

### 1. Your key starts with quantum randomness

A key is only as strong as the randomness it's made from. Quantum IDs take that randomness from a quantum computer:

* bb84 runs jobs on real quantum hardware (currently Rigetti's Cepheus-1-108Q, through Amazon Braket; IBM Quantum is also supported). Measuring qubits produces random bits.
* Each key gets its own 1,024 bits, which are never given to anyone else.
* Each job is recorded on Solana with a **receipt** (hashes only), so anyone can see that a key's seed came from a recorded quantum-computer job. Your ID's NFT links to that receipt once it's activated.

### 2. The key is made in your browser

Your browser mixes the quantum bits with 32 random bytes of its own and generates your Falcon-512 key from the mix. bb84 knows the quantum bits it sent you but never sees your browser's bytes, so nobody else can compute your key. The secret key stays in your browser. The page only ever uploads the public key, when you activate it on Solana.

### 3. Solana checks every Falcon signature

Every Falcon action works the same way: a payment, a sale listing, a profile update or a claim.

1. Your browser signs a message describing exactly what you approve, such as "send 0.5 SOL from alice.quantum's wallet to this address". The message also includes a counter and an expiry about a minute ahead.
2. A Solana program checks the signature against your public key stored on-chain.
3. If it's valid, the action runs exactly as signed. The counter moves on, so that signature can never be used again.

The ID wallets and the Quantum Vault have no private key that could be stolen. Only these programs can move their funds, and only with a valid Falcon signature.

## What the quantum computer does and doesn't do

* **The protection against quantum attacks comes from Falcon itself.** The quantum computer provides high-quality randomness with a public receipt. It isn't what makes the key quantum-resistant.
* **Your normal wallet is still Ed25519.** It pays the fees and holds the ID NFTs. Quantum IDs keep your funds safe even if that key is broken one day:
  * ID wallets never accept the normal wallet key.
  * If someone moves your NFT without a Falcon listing, a safety lock of about 7 days gives your Falcon key time to move the funds ([details](06-renew-sell-and-transfer.md#transfer-without-a-sale-advanced)).
  * **Q-Day protection** makes your Quantum Vault Falcon-only for good ([details](03-falcon-wallets.md#q-day-protection)).
* **Quantum IDs is in Beta.** Start with small amounts.

## Words used in these docs

| Word           | Meaning                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------- |
| Falcon key     | Your Falcon-512 key pair. The secret half signs, and the public half is stored on Solana.          |
| QPU            | Quantum processing unit, a quantum computer's processor                                            |
| Quantum seed   | The 1,024 random bits from a quantum computer that your key starts from                            |
| Receipt        | The on-chain record of the quantum-computer job a seed came from                                   |
| Quantum Vault  | A wallet only your Falcon key can control (and your normal key too, until Q-Day protection is on)  |
| ID wallet      | The wallet that belongs to one Quantum ID                                                          |
| Falcon listing | Putting an ID up for sale with your Falcon key, which freezes its wallet so buyers are safe        |
| Safety lock    | The wait of about 7 days before someone who got an ID without a Falcon listing controls its wallet |
| Q-Day          | The day quantum computers can break today's wallet keys                                            |