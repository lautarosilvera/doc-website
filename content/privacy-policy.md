---
updatedAt: 2026-11-02T01:03:06.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

> **Chain.** nexq accounts are moving to BNB Smart Chain testnet. The signature is ML-DSA-44, checked by precompile `0x71`, inside an ERC-4337 account. A bundler submits the transaction and cannot spend the funds. Where this policy still names Solana or Falcon, that describes the earlier deployment.

# Privacy Policy

<br />

### Privacy Policy governing data collection, storage and use across nexq, .Quantum Domains and .pqc names.

**Last Updated: 2 November 2026**

This Privacy Policy explains how nexq ("nexq", "we", "us", or "our") collects, uses, stores and protects information when you use the nexq services ("Services"). The Services are:

* nexq.pro and its subdomains;
* Quantum ID: the .Quantum Domains (`.quantum`) and `.pqc` name applications;
* nexq Wallet and nexq Vault (the Quantum Vault);
* nexq RNG, solana-qsim and nexq proof receipts;
* the nexq relayer and the nexq Explorer;
* the $NEXQ token presale and distribution;
* related software, and products we launch later (section 1.10).

By using the Services, you agree to the practices described in this policy.

**In short:** we don't ask for your name, email or other personal details. We don't use cookies or analytics. Your keys are created and kept in your own browser. Most of what you do is recorded on the public Solana blockchain, which is permanent.

***

### 1. Information We Collect

#### 1.1. Wallet and Blockchain Addresses

When you use the Services, we process **public** addresses:

* your Solana wallet address;
* your name's NFT and name wallet;
* your Falcon account (qpt entry) and Quantum Vault.

We use them to read your names and balances from the blockchain and to build the transactions you sign.

We do **not** collect, store or have access to your wallet private keys, seed phrases or Falcon signing keys.

#### 1.2. Keys Stored in Your Browser

When you create a Falcon key, or a Solana key in the application, it is generated and stored **in your own browser** (local storage). The application also stores your profiles, recent activity, address lookup tables, last connected wallet and the version of the Terms you accepted. This data stays on your device. **It is never sent to us**, and we cannot read, recover or delete it.

If you download a key backup, that file is saved to your device and is your responsibility.

#### 1.3. Quantum Seed Records (Relayer)

When you create a Falcon key, the nexq relayer gives your browser one unused chunk of bits measured on a real quantum computer. To make sure no chunk is ever handed out twice, the relayer records:

* the **public address** that requested it;
* the chunk number;
* the time.

The relayer sees the chunk it hands out but **not your finished key**. Your browser mixes the chunk with its own random data before generating the key.

#### 1.4. Relayed Transactions and Faucet Grants

When the relayer submits a Falcon-signed transaction or pays a network fee for you, it processes the transaction contents. These are public once they are on-chain.

On devnet, faucet grants are recorded (recipient address, amount, transaction signature and time), so each account can only receive test SOL once.

#### 1.5. Name Metadata

When you register a `.quantum` or `.pqc` name, our server generates the name's artwork (PNG and SVG) and metadata. It pins them to IPFS through Pinata. IPFS content is **public** and can be copied by anyone. Metadata pinned for a name that is not registered within about an hour is removed from our pinning account.

#### 1.6. IP Addresses and Technical Data

Our servers use your **IP address** to apply rate limits, for example on new names, seed chunks, faucet grants and RPC requests. These limits are kept **in memory only** and are not written to our records. The `.quantum` server passes your IP address to our own relayer so its limits apply per visitor; it does not pass it to RPC providers.

Our hosting provider may keep standard web server logs (IP address, time, requested page, browser type) for security and operations.

#### 1.7. On-Chain Data

Everything written to the Solana blockchain is **public and permanent by design**, including:

* your names, their NFTs, expiry dates, state and transfer history;
* **records** you attach to a name (for example avatar, links and addresses);
* your Falcon public key, its registration slot and its quantum-computer receipt;
* all transactions to and from your wallets, name wallets and Quantum Vault.

We cannot delete, change or hide on-chain data.

#### 1.8. $NEXQ Token Presale and Distribution

$NEXQ launches on **Flap** and **Four.meme**. Liquidity is locked on **PinkSale**. The mint is not deployed, so no sale is live. If you take part once a sale is open, we receive your **public wallet address** and the **amounts**, and we use them only to distribute tokens and to apply vesting.

The launchpad may collect more information under its own privacy policy. Token transactions, balances and vesting schedules on PinkSale are public on BNB Smart Chain.

#### 1.9. Developer Tools and Open Source

When you use our open-source code or command-line tools on your own computer, they run locally and do not send us any data. Some of them call Solana RPC providers or quantum-computer providers with your own accounts.

#### 1.10. Products Not Yet Launched

Some products described on our websites are **planned or in design**:

* the **Quantum Gateway**;
* **nexq Multisig**, **nexq Messages** and **nexq Lab**;
* the **nexq SDK**, **scan**, **migrate**, **recovery** and **drop** tools;
* our **EVM** accounts.

They collect no data today. When one launches, we will update this policy before it collects anything new, in particular:

* **Quantum Gateway:** the circuits you submit, and their results, will be sent to the quantum-computer provider you choose (for example Amazon Braket or IBM Quantum). Payments and receipts will be recorded on-chain.
* **nexq Messages and drop:** these are designed so that only encrypted data is stored or relayed, and we cannot read your messages or files.
* **EVM:** EVM accounts run on third-party networks such as Daisugi, which have their own policies.

#### 1.11. What We Don't Collect

We do not use cookies, analytics or advertising trackers. We do not ask for your name, email address, phone number, government ID or payment card details.

***

### 2. How We Use Information

We use the information above to:

* **operate the Services:** read on-chain data, build and relay transactions, pin name metadata and hand out unused seed chunks;
* **distribute $NEXQ tokens:** send presale allocations and apply vesting to the wallet addresses that took part;
* **protect the Services:** apply rate limits, prevent abuse of the relayer, faucets and RPC proxy, and enforce the Terms;
* **fix and improve the Services:** debug problems and understand how features are used, using only the information described here;
* **meet legal obligations** where required.

***

### 3. Third-Party Services

Parts of the Services rely on third parties, which process data under their own privacy policies:

| Provider                                                          | Purpose                                                 | Data involved                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solana RPC providers** (Alchemy, public Solana RPC endpoints)   | Reading the blockchain and sending transactions         | Public addresses and transactions. The `.quantum` and `.pqc` applications send RPC requests through our server, which does not pass your IP address on. The nexq Explorer and the Falcon wallet call public Solana RPC endpoints directly from your browser, so those endpoints see your IP address |
| **Pinata / IPFS**                                                 | Hosting name artwork and metadata                       | Your name, its artwork and public metadata                                                                                                                                                                                                                                                          |
| **Wallet providers** (Phantom, Solflare and others)               | Connecting your wallet and signing                      | Governed by your wallet provider                                                                                                                                                                                                                                                                    |
| **NFT marketplaces and explorers**                                | Displaying and trading names                            | Public on-chain data                                                                                                                                                                                                                                                                                |
| **Hosting provider**                                              | Serving our websites and APIs                           | Standard web server logs                                                                                                                                                                                                                                                                            |
| **Flap, Four.meme, PinkSale**                                      | $NEXQ launch and the liquidity lock                     | Wallet addresses and amounts, once a sale is live. Governed by each platform's own policy. None is live while the mint is undeployed.                                                                                            |
| **Daisugi and other EVM networks** (when our EVM accounts launch) | Running post-quantum EVM accounts                       | Public addresses and transactions on those networks                                                                                                                                                                                                                                                 |

**Quantum computer providers** (Amazon Braket and Rigetti, IBM Quantum) run our circuits. Today **no user data is sent to them**: our quantum jobs contain only circuits and measurement settings. When the Quantum Gateway launches, the circuits you submit through it will be sent to the provider you choose (see section 1.10).

We **do not sell, rent or trade** your information.

We may disclose information if required by law, subpoena, court order or government request, or where necessary to protect our rights, prevent fraud or ensure user safety.

***

### 4. Data Retention

4.1. **Seed and faucet records** (sections 1.3 and 1.4) are kept for as long as the Services run, because they prevent a seed chunk or faucet grant from being reused.

4.1a. **Presale and distribution records** (section 1.8) are kept for as long as needed to distribute tokens, apply vesting, and meet legal and accounting obligations.

4.2. **Rate-limit data** is kept in memory and discarded within about an hour.

4.3. **Server logs** are kept for a limited period for security and operations, as set by our hosting provider.

4.4. **Pinned metadata** stays on IPFS for as long as the name is registered. Other copies may persist on IPFS beyond our control.

4.5. **On-chain data** is permanent and cannot be deleted.

4.6. **Browser data** stays on your device until you remove it (see section 6).

***

### 5. Security

We take reasonable measures to protect the Services and the limited data we hold:

* **keys never reach our servers**: Falcon keys are generated in your browser, and the relayer only ever sees public data and the seed chunk it hands out;
* **secrets stay server-side**: RPC API keys are kept on the server and are never sent to your browser;
* **the relayer checks before it pays**: it simulates requests before paying for them;
* **limited access**: server records are stored with restricted access.

However, **no system is completely secure**. Anyone with access to your device or browser profile may be able to read keys stored in it. Protect your device, and keep your key backup safe and offline.

***

### 6. Your Rights and Choices

Depending on your jurisdiction, you may have rights to access, correct, delete or receive a copy of personal data we hold about you, and to object to certain processing.

* **Off-chain records:** to make a request about seed, faucet or presale records linked to your address, contact us (section 10). Records needed to stop a seed chunk from being reused may be kept in a form that no longer identifies you.
* **Browser data:** you control it. Clearing your browser's site data for our applications deletes it, **including your keys**, so back them up first.
* **On-chain data:** it cannot be deleted. To keep your activity separate from your identity, consider using a dedicated wallet for nexq.

***

### 7. Children's Privacy

The Services are not intended for anyone under 18 (or the age of majority in their jurisdiction). We do not knowingly collect data from minors.

***

### 8. Public Blockchain Notice

By using the Services, you accept that:

* your names, records, Falcon public keys and transactions are **publicly visible and permanent** on Solana;
* anyone can link your wallet addresses, names and Quantum Vault through blockchain explorers;
* **records are public**, so do not put personal or confidential information in them.

***

### 9. Changes to This Policy

We may update this Privacy Policy at any time. Changes take effect when the updated policy is posted with a new "Last Updated" date. For material changes, we will make reasonable efforts to notify users; the `.quantum` application asks you to accept the policy again when it changes.

***

### 10. Contact

For privacy questions or data requests, reach out to us on [X](https://x.com/nexqpro). See also our [Terms and Conditions](https://docs.nexq.pro/#/terms-and-conditions).