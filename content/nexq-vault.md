---
updatedAt: 2026-12-13T07:30:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# nexq Vault

#

**Status:** Designed for BSC testnet · **Group:** Identity & security

## Funds that only an ML-DSA-44 signature can move.

ML-DSA-44 is the signature BSC is shipping a precompile for. nexq Vault is an ERC-4337 account: the key is registered as a hash, and every withdrawal is checked by precompile `0x71`.

The vault contract is **not deployed yet**.

## From key to withdrawal

1. **Seed.** An ML-DSA-44 key is generated from QPU bits mixed with local randomness, so no one else, nexq included, can compute it.
2. **Register.** The account stores a hash of the 1,312-byte public key, plus the QPU receipt. The full public key travels with the user operation.
3. **Fund.** Anyone can send BNB or BEP-20 tokens to the address. CREATE2 makes the address known before deployment.
4. **Q-Day switch.** The owner turns it on. It is irreversible: an ECDSA path can no longer move funds.
5. **Spend.** An ML-DSA-44 signature over the user operation hash is verified by precompile `0x71`. A bundler can pay gas.

## The Q-Day switch

Before the switch, an ECDSA path can still withdraw. After it, only ML-DSA-44 can move funds, even if that ECDSA key leaks.

An ECDSA admin, upgrade or recovery key left in place would undo the protection. The switch removes that path.

* **Irreversible.** It cannot be turned off.
* **Bound to the payout.** The signature covers the user operation hash, so a bundler cannot redirect or replay it.
* **Gas.** The account can pay its own gas, or a bundler can. The bundler's ECDSA signature does not authorize the spend.

Registration is public proof the key existed at that time. A future quantum attacker could break ECDSA. They cannot go back and register a key earlier.
