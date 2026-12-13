---
updatedAt: 2026-12-13T08:00:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Mint a Quantum ID

A `.quantum` name is an ERC-721 on BNB Smart Chain. The wallet inside it is an ERC-4337 account. Spending from it takes an ML-DSA-44 signature, checked by precompile `0x71`.

The name contract is **not deployed**. The app can connect a wallet and check a label. It will not send a mint.

## On BSC testnet

1. Open [id.nexq.pro](https://id.nexq.pro/).
2. Connect a wallet that speaks EIP-1193.
3. Switch to BNB Smart Chain testnet, chain id 97. The button does this if you are on another chain.
4. Type a name. Labels are `a-z`, `0-9` and hyphens, up to 32 characters, and cannot start or end with a hyphen.
5. Check the name. A valid label is not reserved, because there is no registry contract yet.

Testnet BNB comes from the [BNB Chain faucet](https://www.bnbchain.org/en/testnet-faucet). Gas is paid in tBNB. The name price is set when the contract is deployed.

## What the mint will do

When the registry is deployed, one transaction creates the ERC-721 and predicts the account address with CREATE2. The account stores a hash of the ML-DSA-44 public key. The key stays in the browser. A bundler can submit the user operation. Only the ML-DSA-44 signature can move the funds.
