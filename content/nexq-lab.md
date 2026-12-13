---
updatedAt: 2026-10-28T21:14:53.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

> **Chain.** nexq accounts are moving to BNB Smart Chain testnet. The signature is ML-DSA-44, checked by precompile `0x71`, inside an ERC-4337 account. A bundler submits the transaction and cannot spend the funds. The steps below describe the earlier Solana deployment. They are not the BSC flow, and those program addresses are not BSC contracts.

# nexq Lab

#

**Status:** Planned · **Group:** Quantum infrastructure

## The first quantum cryptography protocol, on a real QPU.

nexq Lab runs the 1984 NEXQ protocol on real quantum hardware, with Solana as the public classical channel.

## How it works: the NEXQ protocol on a real QPU

1. **Prepare.** Alice's qubits are prepared in random bases on a QPU.
2. **Measure.** Bob measures each qubit in a random basis of his own.
3. **Compare.** Bases are compared in public on Solana, and qubits measured in mismatched bases are discarded (sifting).
4. **Check.** A sample of the sifted bits gives the error rate on-chain: `qber_bps = errors × 10 000 / n`. Above \~11%, an eavesdropper is flagged.

## What it gives you

* Qubits prepared and measured on a QPU
* Sifting and QBER computed on-chain
* Eavesdropper flagged above \~11% QBER
* Results recorded with a QPU receipt

## Notes

* Runs on a QPU; it doesn't send photons between wallets, so it isn't quantum key distribution (QKD).
* Every run is recorded with a QPU job receipt.
* Designed for learning and for showing real hardware at work.

| Detail  | Value           |
| ------- | --------------- |
| Release | {{LAB_RELEASE}} |
| Lab URL | {{LAB_URL}}     |

## Related

[About the name](../about.md) · [nexq RNG](rng.md) · [All products](README.md)