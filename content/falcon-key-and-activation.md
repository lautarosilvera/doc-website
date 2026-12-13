---
updatedAt: 2026-12-13T08:00:00.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

# ML-DSA key and activation

The account key is ML-DSA-44 (FIPS 204). The contract stores `keccak256` of the 1,312-byte public key. The private key stays in the browser.

Activation is not available until `NexqAccountFactory` is deployed on BSC testnet.

## When the factory is deployed

1. Generate the key in the browser. Download the backup before you continue.
2. The app predicts the account address with CREATE2 from the key hash, the algorithm and a salt.
3. The first user operation deploys the account. The signature in that operation is the public key followed by the 2,420-byte ML-DSA-44 signature.
4. Precompile `0x71` must return 1. A bundler's ECDSA signature only submits the operation.

SLH-DSA-SHA2-128s is the other option. It uses precompile `0x72`, a 32-byte public key and a 7,856-byte signature.

There is no ECDSA owner on the account. Losing the backup means losing the account.
