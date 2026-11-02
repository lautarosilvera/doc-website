---
updatedAt: 2026-11-02T07:49:15.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Falcon key and activation

<br />

Activation links a Quantum ID to your Falcon-512 key. Before activation, the ID's wallet can only receive. After it, only your Falcon key can spend from it.

<br />

![](/images/e9db9469dbffec9be832cd247c450db70e1376a123b62bc52b63eaa789535310-activate-01-id-not-activated.png)

## Not activated vs activated

<Table>
  <thead>
    <tr>
      <th>

      </th>

      <th>
        Not activated
      </th>

      <th>
        Activated
      </th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>
        ID wallet address
      </td>

      <td>
        Fixed at mint
      </td>

      <td>
        The same address
      </td>
    </tr>

    <tr>
      <td>
        Receive SOL and tokens
      </td>

      <td>
        Yes
      </td>

      <td>
        Yes
      </td>
    </tr>

    <tr>
      <td>
        Spend from the ID wallet
      </td>

      <td>
        Nobody can
      </td>

      <td>
        Only your Falcon key
      </td>
    </tr>

    <tr>
      <td>
        NFT image
      </td>

      <td>
        Unchanged
      </td>

      <td>
        Unchanged
      </td>
    </tr>

    <tr>
      <td>
        NFT attributes
      </td>

      <td>
        `state: not activated`, key fields `none`
      </td>

      <td>
        Your key, its quantum-computer receipt and the QPU that seeded it
      </td>
    </tr>

    <tr>
      <td>
        Sell or move the NFT
      </td>

      <td>
        Yes
      </td>

      <td>
        Yes. To sell safely, list it with Falcon first (

        |   |
        | - |

        ## The steps

        1. **Get a Quantum ID.** On mainnet, an ID you hold unlocks the quantum seed for your key. Each ID unlocks one seed.
        2. **Create your Falcon key.** Your wallet signs a free message, and the site makes your key from a quantum seed.
        3. **Activate your key on Solana.** About 0.009 SOL, once per wallet. This also opens your Quantum Vault.
        4. **Back up your key.** On mainnet you can't activate IDs until you've downloaded a backup.
        5. **Activate your IDs**, one at a time or all at once.

        The **Finish setting up** card on Home and on the **Falcon key** page walks you through these steps.

        <br />

        ## Create your Falcon key

        **Create my Falcon key** first asks your wallet to sign this message. Signing is free and sends nothing:

        <br />

        ```
        ```

        \>

        The signature proves the request comes from your wallet. bb84's seed server checks it, and on mainnet it also checks that your wallet holds a Quantum ID. Then it sends a seed: 1,024 bits of randomness measured on a quantum computer (currently Rigetti's Cepheus-1-108Q, through Amazon Braket). Nobody else ever gets the same seed. A signed request is valid for 5 minutes and works once.

        Your browser then makes the key:

        1. It mixes the quantum seed with 32 random bytes of its own.
        2. It generates your Falcon-512 key pair from that mix, inside the page.
        3. It saves the secret key in this browser. Nothing is uploaded.

        Because of step 1, not even bb84's server, which sent the quantum bits, can work out your key.

        ## Activate your key on Solana

        Next, your wallet approves a transaction that registers your key's public half on Solana, together with the receipt of the quantum-computer job that produced your seed. It costs about 0.009 SOL, and the button needs at least 0.01 SOL in your wallet. If your wallet already has enough SOL when you create the key, this approval follows right after the signature.

        This opens your **Quantum Vault**, a wallet that only your Falcon key controls (see Each wallet address can register one Falcon key. If the site says _"This address already has a Falcon key on Solana"_, import that key's backup file instead of making a new one.

        ## Back up your key

        After activation, only your Falcon key can move an ID wallet's funds, and the key exists only in this browser. That's why mainnet asks for a backup before you activate any ID:

        ![]()

        How to store the backup and use it on another device:&#x20;

        ## ivate your IDs

        - **One ID:** open it and press **Activate with my Falcon key**.
        - **All of them:** press **Activate all** on Home or on the IDs page. Several IDs go in one transaction, so your wallet asks you to approve once per group.

        ![]()

        Activation takes effect immediately. Whoever holds the NFT activates it with their own key, so money sent to an ID that was never activated is always reachable by its holder.

        ![]()
      </td>
    </tr>
  </tbody>
</Table>

## What changes on the NFT

Activation updates the NFT's attributes, which you can see on Orb, Solscan, Metaplex Explorer and marketplaces. The image, the name and the wallet address stay the same.

| Attribute                                   | Not activated   | Activated                                                  |
| ------------------------------------------- | --------------- | ---------------------------------------------------------- |
| `state`                                     | `not activated` | `active`                                                   |
| `falcon_entry`                              | `none`          | The address of your Falcon key on Solana                   |
| `qpu_receipt`                               | `none`          | The receipt of the quantum-computer job behind your seed   |
| `qpu`                                       | `none`          | The quantum computer, for example `Rigetti Cepheus-1-108Q` |
| `qpu_provider`                              | `none`          | The provider, for example `Amazon Braket` or `IBM Quantum` |
| `signature_scheme`                          | `Falcon-512`    | `Falcon-512`                                               |
| `wallet`, `name`, `expires_at` and the rest |                 | Unchanged                                                  |

<br />

## If something goes wrong

| Message                                                                     | What to do                                                                   |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| "Mint a Quantum ID first: it unlocks the quantum seed for your Falcon key." | On mainnet, your wallet needs to hold a Quantum ID before it can get a seed. |
| "this ID already unlocked a seed for another wallet: use another ID"        | Each ID unlocks one seed. Use a different ID in this wallet.                 |
| "This wallet can't sign messages."                                          | Use Phantom, Solflare or Backpack.                                           |
| "This address already has a Falcon key on Solana…"                          | Import that key's backup: account menu → **Import a key file**.              |
| "Back up your Falcon key first…"                                            | Account menu → **Back up keys (download)**, then activate.                   |
| The **Activate my key** button is greyed out                                | Your wallet needs at least 0.01 SOL.                                         |