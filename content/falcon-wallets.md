---
updatedAt: 2026-12-13T08:00:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# ML-DSA wallets

A nexq wallet is an ERC-4337 account on BNB Smart Chain. It holds tBNB and BEP-20 tokens. One ML-DSA-44 signature authorizes `execute(address,uint256,bytes)`.

The factory is **not deployed**. You can connect an ordinary wallet on the ID app and read a tBNB balance. That connected wallet is not the post-quantum account.

## What you will sign

The key signs `EntryPoint.getUserOpHash`. That hash covers the call, the gas fields, the chain id and the EntryPoint. Changing any of them after signing makes the signature invalid.

The user operation carries the public key and the signature. The account accepts it only when the key hash matches and precompile `0x71` returns 1.

## Gas

The bundler pays gas in tBNB. ML-DSA-44 verification is 10,000 gas and the signature is about 2.4 KB. The bundler has to allow a user operation that large.
