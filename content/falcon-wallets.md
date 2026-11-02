---
updatedAt: 2026-11-02T07:50:06.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Falcon wallets

Your account on the website can have three kinds of wallet. What sets them apart is which key can move the funds.

![](/images/ae9c95e8e3ded56c7d526b70b4e36d0318d8f808a3716291b87782ae6470c5fb-wallets-01-your-wallets.png)

| Wallet                                         | Who can move funds                                                                          | Use it for                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Your wallet** (Phantom, Solflare, Backpack…) | Your wallet's normal key                                                                    | Paying network fees, holding your ID NFTs, everyday payments |
| **Quantum Vault**                              | Your Falcon key. Your normal wallet key can also use it until you turn on Q-Day protection. | Keeping SOL and tokens safe                                  |
| **ID wallet**, one per Quantum ID              | Only the Falcon key the ID is activated with. Nobody before activation.                     | Getting paid at `name.quantum`, paying from your ID          |

The Quantum Vault and the ID wallets have no private key at all. A Solana program controls each one, and it moves funds only after checking a Falcon-512 signature from your key. For how your normal wallet's Ed25519 key and a Falcon-512 key compare, see [Ed25519 vs Falcon-512](07-how-falcon-512-works.md#ed25519-vs-falcon-512).

## One key, many wallets

One Falcon key protects your Quantum Vault and every ID you've activated. The **Falcon key** page lists them under **What it protects**.

![](/images/4705439f453ac7c25fd919e219961491b7dd9a75b2df74139197c01552fd54fa-wallets-02-one-key-many-wallets.png)

## Receiving

Anyone can send to any of these wallets at any time, including ID wallets that aren't activated yet. An ID wallet that isn't activated can't send anything until the ID is activated.

## How a Falcon payment works

When you send from the Quantum Vault or an ID wallet, the button says **Sign with Falcon and send**:

1. **Your Falcon key signs the exact payment** (amount, recipient, token) in your browser. That approval works only once and expires after about a minute.
2. **Your normal wallet approves the transaction** and pays the network fee. It can't change the payment: the Falcon signature covers every detail.
3. **Solana checks the Falcon signature** against your key's public half, which is stored on-chain. If it's valid, the program sends the funds.

### Signatures used

The key page counts how many Falcon approvals you've used. Each one works once, so nobody can copy a signature and replay it.

## Q-Day protection

"Q-Day" is the day quantum computers become able to break the keys today's wallets use.

![](/images/b3483feb3bd60c7c87742e69017b1b5ed6955acd73591eb91e791738d3b1c978-wallets-03-q-day-protection.png)

|                   | Quantum Vault                                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Off** (default) | Your Falcon key and your normal wallet key can both use the Vault, so it stays usable even if the Falcon key is lost.                                                        |
| **On**            | Only your Falcon key can use the Vault, for good. Even a broken wallet key can't touch it. **This can't be undone**, so turn it on only once your Falcon key backup is safe. |

ID wallets don't need this switch, because they never accept your normal wallet key. Your normal key can still move the NFT itself, for example when you sell it. If someone ever moves your NFT without a Falcon listing, say with a stolen wallet key, they must wait out a safety lock of about 7 days before they control the ID wallet. During that time your Falcon key can move the funds to safety (see [Recover funds](06-renew-sell-and-transfer.md#recover-funds-after-an-unexpected-transfer)).

## Fees

Your normal wallet pays the network fee for every transaction, Falcon payments included. These are small, usually well under 0.001 SOL.

There's one exception. When a Falcon wallet sends a token to someone who has never held that token, the sending wallet pays about 0.002 SOL to open their token account. Keep a little SOL in it.