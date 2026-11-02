---
updatedAt: 2026-11-02T07:46:09.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Mint a Quantum ID

<br />

You mint a Quantum ID like `alice.quantum` in one transaction, and you get a name, an NFT and a wallet together. You don't need a Falcon key to mint. New IDs start out **Not activated**, and you activate them whenever you like (see [Falcon key and activation](02-falcon-key-and-activation.md)).

![](/images/f24c360a986991f80600a748ba8fa0ba0a03497f7370e734bfbd29adea4a69a1-mint-01-mint-card.png)

<br />

## Pick a name

* You can use lowercase letters `a-z`, numbers `0-9` and hyphens, up to 32 characters.
* A name can't start or end with a hyphen.

The box checks the name as you type:

| Shows                          | Meaning                                                                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| ✓ Available                    | Nobody has registered this name.                                                                                                         |
| ✓ Available again (it expired) | An earlier registration ran out. You get a new NFT and a new, empty wallet. The old wallet's funds stay with the old owner's Falcon key. |
| ✗ Taken                        | Someone holds this name. Look it up on **Explore** to see its status.                                                                    |

## Choose how long

You can register for 1 to 5 years, at 0.5 SOL a year. The card shows the total for each period.

* You can renew any time, up to 5 years ahead, and anyone can renew a name for its owner.
* When the paid time ends, the ID keeps working for 90 more days, the grace period.
* After the grace period, anyone can register the name again. They get a new NFT and a new, empty wallet. Funds in the old wallet always stay with its Falcon key.

![](/images/dfe6c2e7b1fd0df4c8e8c68c0945b30cbea44188329035b285d3c0d93e5e008c-mint-02-name-and-cost.png)

## What it costs

| Item         | Amount                                                                   |
| ------------ | ------------------------------------------------------------------------ |
| Registration | 0.5 SOL × the number of years                                            |
| Storage      | About 0.012 SOL. This keeps the name, the NFT and its records on Solana. |
| Network fee  | A tiny amount                                                            |

**Mint ID** stays greyed out until your wallet holds the registration price plus about 0.015 SOL per ID. The line under the button tells you what's missing.

The transaction can't charge you more than the price you saw. If the price changed in the meantime, the mint fails and you're not charged.

## Activated at mint, or later

* **Your Falcon key is already active and backed up:** the new ID is activated in the same transaction, so its wallet answers only to your Falcon key from the start.
* **You don't have a Falcon key yet:** the ID is minted **Not activated**. Its wallet can receive SOL and tokens right away, but nothing can leave it until you activate it.

## What you get

|               | What it is                                                                                                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The name      | `alice.quantum`, registered in the Solana Name Service under `.quantum`                                                                                                    |
| The NFT       | A Metaplex Core NFT in the **Quantum IDs** collection. Its card shows your name and a dot pattern made from it. It has attributes (see ) and room for your public profile. |
| The ID wallet | A wallet address of its own, fixed at mint. No private key exists for it: the Quantum IDs program moves its funds only when the ID's Falcon key approves.                  |

The yearly fee goes to bb84's fee receiver. You can check every address on&#x20;

## After minting

Your new IDs show up on the **IDs** page, marked **Not activated** until you activate them.

![](/images/717a3b8df27de1f2bb2700c0b48c7bfe83106895d95e99aa9a5ec524b493a3e5-mint-03-your-ids.png)

<br />

### Where to see your NFT

Phantom doesn't show Quantum IDs yet, but they are in your wallet. You can see them:

* on the **IDs** page of the website;
* on [Orb](https://orbmarkets.io), [Solscan](https://solscan.io) or [Metaplex Explorer](https://core.metaplex.com/explorer/collection/9xNMpPERaFB2MW7AhZ5QcFvUAzMvqdtPCdHJsnsgNPCB) (each ID page links to all three);
* in [Backpack](https://backpack.app), [Jupiter Wallet](https://jup.ag) or [Solflare](https://solflare.com): import the same wallet there and open the NFTs tab.

**Next:** [create your Falcon key and activate your IDs](02-falcon-key-and-activation.md).