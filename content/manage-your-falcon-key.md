---
updatedAt: 2026-11-02T07:52:10.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Manage your Falcon key

#

Your Falcon key lives in the browser where you created it. This guide covers what the key page tells you, how to back the key up, how to use it on another device, and what to do if you lose it.

## The Falcon key page

![](/images/bacc846d0335120f2a35419649b30464046ff080ff0a124d2d4e6dc01f3a5cb7-key-01-falcon-key-page.png)

| Card               | What it shows                                                                                                                                                                                                                             |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Top                | Your key's fingerprint pattern, and whether the key is active on Solana                                                                                                                                                                   |
| Where it came from | The quantum computer that measured your seed (for example Rigetti Cepheus-1-108Q via Amazon Braket) and when. It also shows your seed's chunk number, which nobody else ever gets, and the receipt of the quantum-computer job on Solana. |
| On Solana          | Your key's on-chain record, when it was registered, **Signatures used**, and Q-Day protection ([what that is](03-falcon-wallets.md#q-day-protection))                                                                                     |
| What it protects   | Your Quantum Vault and every ID wallet activated with this key, with balances                                                                                                                                                             |
| Backup             | **Download key backup**, plus your public key and its technical details                                                                                                                                                                   |

## Back up your key

**Download key backup**, on the key page or in the account menu (**Back up keys (download)**), saves a file named `bb84-quantum-<account>.json`.

![](/images/a1cff54c78f3b8765027130706f6f62db1043939caaa12dd669a489fb28c9159-key-02-backup-and-public-key.png)

What's in the file:

* your Falcon-512 key (secret and public halves);
* the wallet address it belongs to;
* where its seed came from (quantum computer, chunk number, receipt).

The file doesn't contain your wallet's recovery phrase or private key. Still, anyone who has it can approve payments from your Quantum ID wallets and your Quantum Vault, so treat it like a recovery phrase:

* Keep it offline, for example on a USB drive or in a password manager.
* Keep two copies in different places.
* Never send it to anyone, bb84 included. Nobody can recover a lost key for you.

## Use your key on another device or browser

1. Open [id.bb84.live](https://id.bb84.live) there and connect the **same wallet**.
2. Open the account menu (top right), choose **Import a key file**, and pick your backup. If you haven't connected yet, the mint card has **I have a key file**.
3. Check the **Falcon key** page: it should show the same fingerprint and say "Your key is active on Solana".

![](/images/93862411cdeddb0762b92f94f0d03d53ee6f1d054c4ed12b4e79704814a80f3c-key-03-account-menu.png)

On a phone, the key lives in the browser you used. A wallet app's built-in browser and your normal mobile browser keep separate storage, so import the backup into whichever one you use.

## Several wallets in one browser

* **Add another account** connects a second wallet. Each wallet has its own Falcon key.
* **Switch account**, in the same menu, moves between them.
* **Disconnect** signs you out. Your keys stay saved in this browser: reconnect the wallet, or choose the account again, to carry on.

## If you lose your key

If you lose the key and have no backup:

* **ID wallets:** you can't spend from them directly. You still own the NFTs, so there's a way back. Move an ID to a second wallet of yours that has its own active Falcon key (use **Transfer without a sale** on the ID's page), then claim it there. After the safety lock of about 7 days, the new key controls the ID wallet and its funds. On mainnet, the second wallet needs an ID of its own to get its key's quantum seed.
* **Quantum Vault:** with Q-Day protection off, your normal wallet key can still use it, so move the funds out. With Q-Day protection on, they stay locked for good.
* You can't create a new key for the same wallet address, because Solana already holds the record of the old one.

## Good habits

* Download the backup as soon as you create the key, and test it by importing it into a second browser.
* Use a browser you trust. Browser extensions can read the pages you allow them on.
* Turn on Q-Day protection only once your backup is safe.
* Read what you approve. A Falcon approval covers only the exact payment shown, works once and expires after about a minute.