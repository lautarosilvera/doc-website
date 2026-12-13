---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# How ML-DSA-44 works

<br />

Quantum IDs and nexq accounts use **ML-DSA-44**, the signature BSC is adding precompiles for. This page is why, and where the quantum computer comes in.

## The problem: ECDSA and quantum computers

A normal BSC account uses **ECDSA**. The address is derived from that public key, and once you send a transaction the key material is public forever.

ECDSA is safe against today's computers. A large enough quantum computer running **Shor's algorithm** recovers the private key from the public key. The day that becomes practical is often called **Q-Day**. Nobody knows when. After it, every address that has revealed its key is exposed at once.

## The answer: ML-DSA-44

**ML-DSA-44** is the lattice signature in FIPS 204. It is the general-purpose default in BNB Chain's post-quantum wallet demo.

* Signatures are about **2.4 KB**.
* The public key is **1,312 bytes**. The account stores a **hash** of it. The full key travels with the user operation.
* Verification is precompile **`0x71`**, at **10,000 gas**. Doing the same check in ordinary bytecode is far more expensive.
* A result of `1` is the only accept. A bad length, encoding or signature returns `0` and does not revert.

**SLH-DSA-SHA2-128s** (FIPS 205) is the conservative option. Its security rests on SHA-256. Signatures are about **7.9 KB**, and precompile **`0x72`** costs **60,000 gas**. nexq accounts default to ML-DSA-44.

## ECDSA vs ML-DSA-44

| | ECDSA | ML-DSA-44 |
| --- | --- | --- |
| Used by | Normal BSC wallets | nexq Wallet and nexq Vault |
| Built on | Elliptic curves | Lattices (FIPS 204) |
| Against a large quantum computer | Broken by Shor's algorithm | No known attack of that kind |
| Checked by | Every BSC validator, for a normal transaction | Precompile `0x71`, when the account asks |
| Where the key lives | The account and the key are one thing | The account is a contract. The key is separate. |
| Key made from | The wallet's randomness | Quantum-computer randomness mixed with the browser's |

## Two signatures, two jobs

An ERC-4337 bundle has two signatures:

1. The **bundler** signs the outer transaction with ECDSA. That only submits the bundle and pays gas.
2. The **user** signs the user operation with ML-DSA-44. That is what can move BNB or tokens.

A stolen bundler key cannot spend the account. An ECDSA admin key, upgrade path or recovery module left on the account would. After the Q-Day switch, that path is gone.

The hash the user signs comes from `EntryPoint.getUserOpHash()`. It covers the call, the gas fields, the chain id and the EntryPoint, so the signature cannot be replayed on another chain. Gas is estimated first, then the operation is signed. Changing a gas field after signing invalidates the signature.

## How a Quantum ID uses the key

### 1. The key starts with quantum randomness

A key is only as strong as the randomness it is made from.

* nexq runs jobs on real quantum hardware (Rigetti through Amazon Braket, and IBM Quantum). Measuring qubits produces random bits.
* The browser mixes those bits with its own randomness and generates the ML-DSA-44 key. nexq never sees the browser's bytes, so nobody else can compute the key.
* The job is recorded with a **receipt** (hashes only), linked from the ID.

### 2. The account checks every spend

1. The browser signs the user operation hash.
2. The account checks that the supplied public key matches the stored hash.
3. The account calls precompile `0x71`. If the result is `1`, the call runs. The nonce moves, so that signature cannot be used again.

The address can be known before the contract exists. The factory computes it with CREATE2.

## What the quantum computer does and doesn't do

* **The protection against quantum attacks comes from ML-DSA-44.** The quantum computer provides randomness and a public receipt. It is not what makes the signature quantum-resistant.
* **A normal ECDSA wallet is still how gas can be paid**, when a bundler is not used. It does not spend a Q-Day account.
* **The BSC contracts for names, receipts and the account are not deployed yet.** The precompile addresses are the ones in BEP-736 and the BNB Chain wallet demo.
