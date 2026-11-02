---
updatedAt: 2026-11-02T07:51:22.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Send, receive and look up

#

On the **Send & receive** page you can send SOL or tokens from any of your wallets, to an address or to a Quantum ID.

![](/images/737fae056e49124f6db31abb0080fcba2d6840d13e825734216476f579fb6a8f-send-01-send-to-quantum-id.png)

## Send

| Field                 | What to enter                                                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **From**              | Your wallet (approved by your wallet, button **Send**), your Quantum Vault, or an activated ID wallet (approved by your Falcon key, button **Sign with Falcon and send**) |
| **To**                | A Solana address or a Quantum ID like `alice.quantum`                                                                                                                     |
| **What**              | SOL or any token the chosen wallet holds                                                                                                                                  |
| **Amount**            | Any amount, even a very small one                                                                                                                                         |
| **Add a note (memo)** | Optional, up to 100 characters. It's saved on-chain with the payment and anyone can read it.                                                                              |

### Paying a Quantum ID

Type `alice.quantum` in **To** and the site sends the payment to that ID's wallet. It won't send to a name that isn't registered or has expired.

* A payment to `alice.quantum` always goes to the ID's own wallet, never to an address the owner lists in their profile.
* Other wallet apps don't understand `.quantum` names yet. To get paid from them, share your ID wallet's address: copy it from the ID's page or from **Receive**.

### Sending from an ID wallet or the Quantum Vault

![](/images/cd875403f7979c95beb29f552620a26ec561534ed57a38d3252afeabd70e0df7-send-02-send-from-id-wallet.png)

Your Falcon key approves the payment and Solana checks the signature. Your normal wallet just pays the network fee ([how it works](03-falcon-wallets.md#how-a-falcon-payment-works)).

Only activated IDs whose wallet your key controls appear under **From**. An ID that's up for sale is frozen until the sale ends.

### Tokens

If the recipient has never held the token you're sending, the transfer opens a token account for them. The sending wallet pays about 0.002 SOL for it, so a Falcon wallet that sends tokens needs a little SOL too.

## Post a memo from your ID

An activated ID wallet can do more than send. It can use any Solana app or program, with your Falcon key's approval. On the ID's page, **Programs → Post an on-chain memo** shows this. It writes a short message (up to 120 characters) on-chain from your ID wallet, signed with Falcon.

## Receive

The **Receive** card lists every address you can share, with a copy button for each.

![](/images/007f0c47ff0dbcab5ab137c3246dedeea7f06d1fea5c37fe99edc82a290a139f-send-03-receive-addresses.png)

| Badge         | Meaning                                                           |
| ------------- | ----------------------------------------------------------------- |
| Classic       | Your normal wallet                                                |
| Falcon        | Only your Falcon key can spend from it                            |
| Not activated | Can receive now. You can spend from it after you activate the ID. |

## Look up any Quantum ID

**Explore → Find a Quantum ID** shows any ID's public details, straight from Solana:

![](/images/c40436e426fc08600f8807b641fbb73aa69ec76133add8327ebda35f15e597e9-send-04-look-up-an-id.png)

| Row                     | What it tells you                                                             |
| ----------------------- | ----------------------------------------------------------------------------- |
| Status                  | Active, Not activated, For sale, Sold, Safety lock, Expired…                  |
| Buying it?              | Whether buying it right now is safe (see below)                               |
| Paid until              | When it expires, or until when its grace period runs                          |
| Pays to (ID wallet)     | The address that payments to the name go to                                   |
| Balance                 | SOL in the ID wallet                                                          |
| NFT owner               | Who holds the NFT                                                             |
| Falcon key              | The key it's activated with, and which quantum computer seeded it             |
| NFT                     | Links to Solscan, Orb, Metaplex Explorer and the metadata                     |
| Published by the holder | The owner's profile and links. The owner wrote these, and nobody checks them. |

**Send to alice.quantum** opens the Send form with the name filled in.

### Before you buy a Quantum ID

| Status                   | What you'd get                                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| For sale (Falcon-listed) | **Safe to buy.** The wallet is frozen during the sale, and you take control as soon as you claim it.                                                                                                                |
| Active, but not listed   | The NFT only, at first. The seller's Falcon key keeps control of the wallet until you claim it and a safety lock of about 7 days ends, so the wallet could be emptied. Ask the seller to list it with Falcon first. |
| Not activated            | Its wallet has never been spendable. You activate it with your own key, right away.                                                                                                                                 |
| Expired, or NFT burned   | Not for sale                                                                                                                                                                                                        |

Further down, **Explore** lists every registered Quantum ID and the program's settings: price per year, safety lock, royalties, number of IDs, and how many quantum seeds are left.