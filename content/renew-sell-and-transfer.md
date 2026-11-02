---
updatedAt: 2026-11-02T07:53:40.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Renew, sell and transfer

#

Each Quantum ID has its own page with everything you can do with it. This guide covers keeping an ID, your public profile, selling it safely, giving it away, and what claims and the safety lock are for.

![](/images/ac7fb7bb8d7535e67f5e766af521405a1b4abc9c82843798c2d15a2db982a210-manage-01-id-page-tools.png)

## Renew

![](/images/780edda2c8a417a3bd07bfd6f0d3ae0191e5317174ea51f3111c763b9a77c022-manage-02-renew.png)

* Add 1 to 5 years at a time, up to 5 years ahead. Each year costs the same as at mint.
* Anyone can renew any ID. Renewing only adds time and never changes who owns it.
* In the last 30 days the status shows **Expires soon**.

### When an ID expires

| Phase             | What happens                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Paid time ends    | The ID keeps working for 90 more days and shows **Renew now**. Renew before the grace period ends.                     |
| Grace period ends | The ID is **Expired**. Anyone can register the name again, and they get a new NFT and a new, empty wallet.             |
| Afterwards        | The old wallet's funds still belong to its Falcon key. Its owner can move them out from the old ID's page at any time. |

## Profile and links

You can publish a public profile on your ID's NFT: display name, bio, avatar, website, X, GitHub, Telegram, Discord, SOL/ETH/BTC addresses, and custom `key: value` lines. Everything together is limited to 400 bytes.

![](/images/177b5b64d8d43b4d9f15ee1f2151b8284d067324ba2f0fda9faf153b97be4f3e-manage-03-profile-and-links.png)

* You save it with **Sign with Falcon and save**, so only the ID's Falcon key can change it.
* It's public: Explore and anyone reading the NFT can see it.
* Nobody checks it. It's what the owner says about themselves.
* Payments to `name.quantum` always go to the ID wallet, never to an address listed in the profile.
* When the ID changes hands, the previous owner's profile is hidden automatically.

## Sell safely

The ID's wallet can hold funds, so a buyer needs to know the seller can't empty it after the sale. That's what a **Falcon listing** is for: list the ID with your Falcon key before selling it anywhere, on Magic Eden, Tensor or privately.

![](/images/7674b04b6b9fd6253a59ebd6262deefb72240d0c5e3a91c406e7aa73bbbbdf7e-manage-04-put-up-for-sale.png)

1. Open **Move this Quantum ID → Put it up for sale** and set a sale window, from 1 minute to 30 days.
2. During the window the ID wallet is **frozen**: nobody can move its funds, you included.
3. Buyers see **For sale (Falcon-listed)**, and Explore tells them it's **Safe to buy**.
4. When the NFT moves to a buyer, by a marketplace sale or by **Transfer to buyer** for a private deal, the buyer claims it with their own Falcon key and takes control at once.
5. Changed your mind? Use **Cancel sale**.

Notes:

* You can't list an ID that expires within 30 days. Renew it first.
* Marketplace resales pay a 10% royalty to bb84.

## Give it to someone

![](/images/f6fbc21ff077a88596529bbbd24bcf6b9573ec6d71ecf36ffcdde995c56617cd-manage-05-give-to-someone.png)

**Give it to someone** moves the NFT with your Falcon key's approval:

* **To another person:** they claim it with their own Falcon key and take control of its wallet right away.
* **To your own other wallet:** tick *"It's my own other wallet: keep my Falcon key in control"*. The NFT moves, and your Falcon key keeps controlling its wallet.

## Transfer without a sale (advanced)

**Transfer without a sale** moves the NFT using only your normal wallet, the same way a marketplace sale works when there's no Falcon listing. Because no Falcon approval is involved, the new owner gets a **safety lock**:

| Step                       | New owner                                                                  | Previous owner                                     |
| -------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------- |
| NFT arrives                | Status **Unclaimed**. Press **Start claim**.                               | Status **Moved away**                              |
| Safety lock (about 7 days) | Status **Safety lock**: **Finish claim** unlocks when it ends              | Their Falcon key can still move the wallet's funds |
| Lock over                  | Press **Finish claim**. From then on their Falcon key controls the wallet. | No more control                                    |

<br />

Why the lock? If someone steals or breaks your wallet key, the most they can do is move your NFT. The lock gives your Falcon key time to get the money out first.

### Recover funds after an unexpected transfer

If one of your IDs left your account and you didn't move it, its page shows **Recover: This Quantum ID left your account**. Press **Move its funds** and send everything to a safe address before the new holder's lock ends. The NFT stays with them, but the funds are yours.

> **Screenshot to add:** `img/manage-07-recover-funds.png`<br />The previous owner's view: the red "Recover, This Quantum ID left your account" card with the **Move its funds** button.

## When you buy or receive an ID

| Status on your side                                              | What to do                                                                    |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Ready to claim** (bought while Falcon-listed, or given to you) | Press **Claim with my Falcon key**. You're in control at once.                |
| **Unclaimed** (arrived without a Falcon listing)                 | Press **Start claim**, wait out the safety lock, then press **Finish claim**. |
| **Not activated**                                                | Press **Activate with my Falcon key**. You're in control at once.             |

You need your own active Falcon key to claim (see [Falcon key and activation](02-falcon-key-and-activation.md)).

<br />

## All statuses

| Status                 | Meaning                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| Not activated          | Its wallet can receive, and nothing can leave it until the holder activates the ID            |
| Active                 | Its Falcon key controls the wallet                                                            |
| Expires soon           | Less than 30 days left: renew                                                                 |
| Renew now              | Paid time is over and the 90-day grace period is running                                      |
| For sale               | Falcon-listed: the wallet is frozen until the sale ends                                       |
| Sold / Ready to claim  | Sold while listed, waiting for the buyer's claim                                              |
| Unclaimed / Moved away | Moved without a Falcon listing and not claimed yet                                            |
| Safety lock            | A claim is waiting out the lock of about 7 days                                               |
| Expired                | Anyone can register the name again. The old wallet's funds stay with the old key.             |
| NFT burned             | The NFT is gone, but the wallet still answers to its Falcon key, which can move the funds out |