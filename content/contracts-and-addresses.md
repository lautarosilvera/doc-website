---
updatedAt: 2026-11-02T07:55:16.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Contracts and addresses

#

Quantum IDs run on Solana mainnet. Every address below is public, so you can check it yourself on [Solscan](https://solscan.io), [Orb](https://orbmarkets.io) or [Metaplex Explorer](https://core.metaplex.com/explorer).

## Programs

| Program            | What it does                                                                                                                                 | Address                                        | Links                                                                                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **quantum\_names** | Quantum IDs themselves: registers names, mints the NFTs, holds the ID wallets, and handles activation, sales, transfers, claims and profiles | `CCuS2SxmNs5sK3yM2PHPY8vSEwrxngRjesndJNQGgEVD` | [Solscan](https://solscan.io/account/CCuS2SxmNs5sK3yM2PHPY8vSEwrxngRjesndJNQGgEVD) · [Orb](https://orbmarkets.io/address/CCuS2SxmNs5sK3yM2PHPY8vSEwrxngRjesndJNQGgEVD) |
| **qpt**            | Falcon-512 keys: registers your key, checks Falcon signatures on-chain, holds your Quantum Vault                                             | `E4cwdChwHz3bqfeLUdJcRnPSsgKBEz7mwov1qCHgEmsK` | [Solscan](https://solscan.io/account/E4cwdChwHz3bqfeLUdJcRnPSsgKBEz7mwov1qCHgEmsK) · [Orb](https://orbmarkets.io/address/E4cwdChwHz3bqfeLUdJcRnPSsgKBEz7mwov1qCHgEmsK) |
| **qproof**         | Quantum-computer receipts: records each QPU job that seeds come from (hashes only)                                                           | `6pxqWGoxSRBwmL6GJie9BD43HGe3ybFu9xmJQ24TvcXB` | [Solscan](https://solscan.io/account/6pxqWGoxSRBwmL6GJie9BD43HGe3ybFu9xmJQ24TvcXB) · [Orb](https://orbmarkets.io/address/6pxqWGoxSRBwmL6GJie9BD43HGe3ybFu9xmJQ24TvcXB) |

### Program details

| Program        | Program data account                                                                                                      | First deployed                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| quantum\_names | [`HYmMkEixnofUYMzAVT3rBZBmC8Jo619BQNYnjdpeyU6U`](https://solscan.io/account/HYmMkEixnofUYMzAVT3rBZBmC8Jo619BQNYnjdpeyU6U) | 2026-11-01, slot 464,259,732. Updated 2026-11-02 (twice, see [History](#history)). |
| qpt            | [`FEgN9mDUsP7VzuWFFteYRLCts6tSpBmggxdFrhpSJhe1`](https://solscan.io/account/FEgN9mDUsP7VzuWFFteYRLCts6tSpBmggxdFrhpSJhe1) | 2026-11-01, slot 464,259,641                                                       |
| qproof         | [`2VLtHKCywYPKCwuVrCaknUDbTRUnTry7fFTEcidheVK7`](https://solscan.io/account/2VLtHKCywYPKCwuVrCaknUDbTRUnTry7fFTEcidheVK7) | 2026-11-01, slot 464,259,528                                                       |

During Beta, bb84 can still update these programs. Every update is a public transaction you can see on the program's Solscan page.

### Programs Quantum IDs build on

| Program             | Used for                               | Address                                        | Links                                                                                                                                                                  |
| ------------------- | -------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metaplex Core       | The Quantum ID NFTs and the collection | `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d` | [Solscan](https://solscan.io/account/CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d) · [Orb](https://orbmarkets.io/address/CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d) |
| Solana Name Service | The `.quantum` names                   | `namesLPneVptA9Z5rqUDD9tMTWEJwofgaYwp8cawRkX`  | [Solscan](https://solscan.io/account/namesLPneVptA9Z5rqUDD9tMTWEJwofgaYwp8cawRkX) · [Orb](https://orbmarkets.io/address/namesLPneVptA9Z5rqUDD9tMTWEJwofgaYwp8cawRkX)   |

## Collection and accounts

| What                                                                                                                      | Address                                        | Links                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quantum IDs collection** (Metaplex Core): 10% royalties; its verified creator is the Quantum IDs settings account below | `9xNMpPERaFB2MW7AhZ5QcFvUAzMvqdtPCdHJsnsgNPCB` | [Metaplex](https://core.metaplex.com/explorer/collection/9xNMpPERaFB2MW7AhZ5QcFvUAzMvqdtPCdHJsnsgNPCB) · [Solscan](https://solscan.io/account/9xNMpPERaFB2MW7AhZ5QcFvUAzMvqdtPCdHJsnsgNPCB) · [Orb](https://orbmarkets.io/address/9xNMpPERaFB2MW7AhZ5QcFvUAzMvqdtPCdHJsnsgNPCB) |
| `.quantum`**&#x20;root** (Solana Name Service), owned by the Quantum IDs settings account below                           | `CufyPfywhhTv72U82iTUp2mtoJiQJADyAdJCUWM9esnn` | [Solscan](https://solscan.io/account/CufyPfywhhTv72U82iTUp2mtoJiQJADyAdJCUWM9esnn) · [Orb](https://orbmarkets.io/address/CufyPfywhhTv72U82iTUp2mtoJiQJADyAdJCUWM9esnn)                                                                                                          |
| **Quantum IDs settings**: price per year, fee receiver, safety lock length                                                | `YP9qtEognS27zoiweQR8vwThhNBdqxSsFf2EhsSwiGN`  | [Solscan](https://solscan.io/account/YP9qtEognS27zoiweQR8vwThhNBdqxSsFf2EhsSwiGN) · [Orb](https://orbmarkets.io/address/YP9qtEognS27zoiweQR8vwThhNBdqxSsFf2EhsSwiGN)                                                                                                            |
| **Fee receiver**: registration and renewal fees, royalties                                                                | `EGb5vVWyLPbpvQbe5jZVsnyQPJUxQnyPFGCFwrMPqRWt` | [Solscan](https://solscan.io/account/EGb5vVWyLPbpvQbe5jZVsnyQPJUxQnyPFGCFwrMPqRWt) · [Orb](https://orbmarkets.io/address/EGb5vVWyLPbpvQbe5jZVsnyQPJUxQnyPFGCFwrMPqRWt)                                                                                                          |
| **Falcon key registry** (qpt)                                                                                             | `3GWMeSVXTNJfi6WKkRCWEobpXGqNqRNF9LDGpTAMvjnh` | [Solscan](https://solscan.io/account/3GWMeSVXTNJfi6WKkRCWEobpXGqNqRNF9LDGpTAMvjnh) · [Orb](https://orbmarkets.io/address/3GWMeSVXTNJfi6WKkRCWEobpXGqNqRNF9LDGpTAMvjnh)                                                                                                          |
| **Quantum seed receipt**, mainnet seed pool: Rigetti Cepheus-1-108Q via Amazon Braket, real quantum hardware              | `Ewp4qCVX3AbHu35nrxipabHPm3D5ouLZodnWQdBkgb3H` | [Solscan](https://solscan.io/account/Ewp4qCVX3AbHu35nrxipabHPm3D5ouLZodnWQdBkgb3H) · [Orb](https://orbmarkets.io/address/Ewp4qCVX3AbHu35nrxipabHPm3D5ouLZodnWQdBkgb3H)                                                                                                          |

### Example Quantum ID

`quantum-id-test.quantum`, minted through the website on 2026-11-02:

| What | Address                                        | Links                                                                                                                                                                                                                                                             |
| ---- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFT  | `BtqvtA8cDVofABH8Hp2v1JjPXQvHNecvFDG4Pqbu9kmN` | [Metaplex](https://core.metaplex.com/explorer/BtqvtA8cDVofABH8Hp2v1JjPXQvHNecvFDG4Pqbu9kmN) · [Solscan](https://solscan.io/token/BtqvtA8cDVofABH8Hp2v1JjPXQvHNecvFDG4Pqbu9kmN) · [Orb](https://orbmarkets.io/token/BtqvtA8cDVofABH8Hp2v1JjPXQvHNecvFDG4Pqbu9kmN/) |

On Metaplex Explorer, open **Attributes** to see the fields described in [What changes on the NFT](02-falcon-key-and-activation.md#what-changes-on-the-nft). Every ID page on the website links to the same three explorers.

## Settings

| Setting                        | Value                                                                                                                             |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Price per year                 | 0.5 SOL, since 2026-11-02. Renewals cost the same. The website shows the live value on the mint card and under Explore → Program. |
| Registration period            | 1 to 5 years, renew up to 5 years ahead                                                                                           |
| Grace period after expiry      | 90 days                                                                                                                           |
| Listing cutoff                 | No new sale listings in an ID's last 30 days                                                                                      |
| Safety lock                    | 1,500,000 slots, about 7 days                                                                                                     |
| Royalties                      | 10% to the fee receiver                                                                                                           |
| Profile size                   | 400 bytes per ID                                                                                                                  |
| A Falcon approval is valid for | About 1 minute (150 slots), and works once                                                                                        |
| Signature scheme               | Falcon-512                                                                                                                        |

## History

| Date       | What                                                                          | Transaction                                                                                                                 |
| ---------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-01 | qproof deployed                                                               | [7aVYvHDM…](https://solscan.io/tx/7aVYvHDMFjoa2h9jrMCntczk7Psu55bUcUS23M8LcCvsuebwFFhCneHbxdoK9F7aZqija2jL6V7jJgcjHVqmpP9)  |
| 2026-11-01 | qpt deployed                                                                  | [dAqQtCnr…](https://solscan.io/tx/dAqQtCnrxNLs4iZcv5vw6wF8smrasibr45q6uaqtgy1PvKw27bGtx6NeCSUELRbLtqvFGPoRi28CmVERotLwWTL)  |
| 2026-11-01 | quantum\_names deployed                                                       | [rDc8vByZ…](https://solscan.io/tx/rDc8vByZTJRFXqXWrDNcvDYhjKz5An49tit9KhCeV1vvrrizSQbUwA43TrADFbavCnuTbeEVytS6kgPQCxW3fzC)  |
| 2026-11-01 | First quantum-computer job recorded (mainnet seed pool)                       | [3YeRoyF9…](https://solscan.io/tx/3YeRoyF9abT66HLVhKZwJfQLo2bK63FVQRaC7ouo8msZvWtnCGcMgwiq6uToKptsAm15sHKmvPc9QReQFq6gzUN1) |
| 2026-11-01 | Quantum IDs set up: settings and collection created                           | [5ugotzwK…](https://solscan.io/tx/5ugotzwKKCzCtVYaJt2v7Rqfe4oB2qZ1s2WrKa3iGABJLM1qmUpork8UjqXKehnjNQ1WDWdccn5voPMGWZdeaJYg) |
| 2026-11-01 | `.quantum` root handed to the Quantum IDs program                             | [4BKU8qo9…](https://solscan.io/tx/4BKU8qo9XM52hwVwhPtA8GCUgkjuoowogzvE39DGTL54HpVvrZaZT9ovigGvQiWGQw5kg8hsrfwQz5sDWiv1STRg) |
| 2026-11-01 | Royalties set to 10%                                                          | [PSEZvNRA…](https://solscan.io/tx/PSEZvNRAKgSBGuYnV41ZCc5WwTSL5DW7T3ssDrYUYm7oJaAPXwEfXvvFwkiDCq4tVmneFS8f84Sa4hKkujECj9E)  |
| 2026-11-01 | Collection's verified creator set                                             | [3c7UN8g8…](https://solscan.io/tx/3c7UN8g8YABeSqpeCEHnjT6bCLKcwCY1ok3j6rQ4Kwu7HKBMoF3hsnpZiKFGfXS4Lcehzwq3RsRGifzQzbznU1wi) |
| 2026-11-02 | quantum\_names update: mint now and activate later; QPU attributes on the NFT | [5rKCVtCD…](https://solscan.io/tx/5rKCVtCDuwGdaeYLk2XMJtXfr1D5qjFn237oPAnrFoP5RdrAcNhjSnbmAxBp6i9195QgDnegJnWMSxzLuJJRK2jr) |
| 2026-11-02 | quantum\_names update: the collection can be renamed                          | [2VigrsND…](https://solscan.io/tx/2VigrsNDTN21N7ycNGcJuMjsSnosRMERnYKLY1ACwtYoC5DxgJYh4wf5zjDgTG3gXNob38oKBdmb4RXdwehwreLy) |
| 2026-11-02 | Collection renamed "Quantum IDs", with a new description                      | [4Bjeim2F…](https://solscan.io/tx/4Bjeim2FhPfQfhidfW93LvYNHWmRWh1vbEHMuvaAX2cGfwznTcRToqcLs7GFMfoFBES7zJEQYkPLancWDrREBcRG) |
| 2026-11-02 | Price set to 0.5 SOL a year                                                   | [4nR22oeC…](https://solscan.io/tx/4nR22oeCQzbNhZTMPwFWx3Pr9Fs2MDfks1pHiHnx5dXq3YuM1VFtSB25CwKaSd5aRpZ7Mng4eXeV7z5Em5j51ypA) |