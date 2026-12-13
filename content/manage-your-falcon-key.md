---
updatedAt: 2026-12-13T08:00:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# Manage your ML-DSA key

The key is created in the browser. The account stores only a hash of the public key. Rotating the key means a new account: the hash is fixed in the constructor.

## Backup

Save the key file before you fund the account. nexq cannot recover it. A backup is the only way back in.

## What the chain shows

The explorer shows the account address, its tBNB balance and whether it has code. It does not show the ML-DSA private key. The public key travels with each user operation and is not stored in full on the account.

## Q-Day

The account has no ECDSA path. There is nothing to switch off later. A bundler signature cannot spend the funds.
