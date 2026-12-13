---
updatedAt: 2026-12-13T08:00:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Send, receive and look up

Addresses on BSC are 20 bytes, `0x` plus 40 hex characters. The same address format is used for the post-quantum account. There is no new address type.

## Look up

The [explorer](https://explorer.nexq.pro/) reads BNB Smart Chain testnet. Paste an address or a transaction hash. A 20-byte value shows balance, nonce and code size. A 32-byte hash shows the transaction. Each result links to [testnet.bscscan.com](https://testnet.bscscan.com).

## Receive

Send tBNB or a BEP-20 to the account address. The account contract has a `receive` function, so plain tBNB transfers are accepted once the account exists.

## Send

A send is a user operation whose call is `execute`. The ML-DSA-44 signature authorizes it. The factory is not deployed, so the ID app does not build that operation yet.
