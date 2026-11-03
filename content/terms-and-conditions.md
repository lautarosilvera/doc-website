---
updatedAt: 2026-11-02T02:46:56.000Z
agentTools:
  projectIndex: https://docs.bb84.live/llms.txt
---

# Terms and Conditions

<br />

### Terms and Conditions governing the use of bb84, .Quantum IDs, .pqc IDs and all associated services.

**Last Updated: 2 November 2026**

Please read these Terms and Conditions ("Terms") carefully before using bb84 ("bb84", "we", "us", or "our"). The services covered are listed in section 2 ("Services"). By accessing or using any part of the Services, you ("User", "you", "your") agree to be bound by these Terms. The ways you use them include:

* visiting bb84.live or its subdomains;
* registering, renewing, buying, selling or using a `.quantum` or `.pqc` name;
* creating or using a Falcon-512 key, a name wallet or a Quantum Vault;
* using the bb84 relayer, explorer or software.

If you do not agree to these Terms, do not use the Services.

***

### 1. Eligibility

1.1. You must be at least 18 years of age (or the age of majority in your jurisdiction) to use the Services.

1.2. By using the Services, you represent and warrant that you have the legal capacity to enter into a binding agreement and that your use of the Services does not violate any applicable law or regulation in your jurisdiction.

1.3. You are responsible for ensuring that your use of the Services, including any cryptocurrency, NFT or domain-name transactions, complies with all applicable laws in your jurisdiction.

1.4. The Services are not available to persons or entities subject to sanctions, or located in jurisdictions where the use of blockchain-based services or cryptocurrency is prohibited.

***

### 2. The Services

2.1. bb84 connects real quantum computers to the Solana blockchain. The Services include the following products, with their status as of the date above:

| Product                                        | What it is                                                                                                                                   | Status                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Quantum ID / .Quantum Domains** (`.quantum`) | Names on Solana. Each is an SPL Name Service subdomain and a Metaplex Core NFT, with its own name wallet                                     | Live on Solana mainnet                       |
| **Quantum ID** (`.pqc`)                        | The same kind of names under the `pqc` root                                                                                                  | Solana devnet                                |
| **bb84 Wallet**                                | A Falcon-512 smart account (the **Quantum Vault** in the `.quantum` app): one Falcon signature authorizes any Solana instruction             | Mainnet (inside .Quantum Domains) and devnet |
| **bb84 Vault**                                 | Falcon-512 custody with an optional, irreversible **Q-Day protection** switch                                                                | Mainnet (inside .Quantum Domains) and devnet |
| **bb84 RNG** (`qentropy`)                      | Quantum-seeded commit-reveal randomness for Solana programs                                                                                  | Devnet                                       |
| **solana-qsim** (`qsim`)                       | On-chain checks of quantum-computer results                                                                                                  | Devnet; open source                          |
| **bb84 proof receipts** (`qproof`)             | Receipts for quantum-computer jobs                                                                                                           | Mainnet and devnet                           |
| **bb84 relayer**                               | Hands out quantum-computer seed material for new keys and, where offered, submits transactions and pays network fees for you                 | Mainnet (seed material only) and devnet      |
| **bb84 Explorer and websites**                 | Read-only views of on-chain data and product information                                                                                     | Live                                         |
| **Quantum Gateway**                            | Running circuits on real quantum computers from a Solana wallet, paid through on-chain escrow                                                | In design                                    |
| **bb84 Multisig, bb84 Messages, bb84 Lab**     | M-of-N post-quantum treasuries; post-quantum encrypted messages between wallets; the BB84 protocol on a real quantum computer                | Planned                                      |
| **bb84 SDK, scan, migrate, recovery, drop**    | Developer packages; exposed-key checks; moving funds into a bb84 Vault; backup and time-locked recovery; post-quantum encrypted file sharing | Planned                                      |
| **EVM**                                        | The same post-quantum design for EVM accounts, built on the Daisugi test network                                                             | In development (test network only)           |

2.1a. **Planned and in-design products are not available yet.** Descriptions on our websites show intended features, which may change or never launch. When a product launches, it is covered by these Terms, plus any additional terms we publish for it.

2.1b. **Third-party networks.** EVM work runs on Daisugi and other networks operated by third parties. Their rules and availability are outside our control.

2.2. Some Services run on **Solana devnet**, a test network. Devnet tokens, names and accounts have **no monetary value** and may be reset or removed at any time.

2.3. The Services are in **Beta**. Features, fees and availability may change. Start with small amounts.

***

### 3. Wallets, Keys and Self-Custody

3.1. **The Services are non-custodial.** You hold your own keys:

* your Solana wallet key (for example Phantom or Solflare, or a key created in your browser);
* your **Falcon-512 signing key**.

We do not store, manage, or have access to your private keys, seed phrases or Falcon signing keys, and we cannot recover them.

3.2. **Falcon keys are created in your browser.** The relayer gives you one unused chunk of bits measured on a real quantum computer. Your browser mixes it with its own random data and generates your Falcon key locally. The finished key never leaves your device unless you export it.

3.3. **Keys are stored in your browser** (local storage) and in any backup file you download. If you clear your browser data, lose your device or lose your backup, **you will permanently lose access** to the name wallet and Quantum Vault controlled by that key. We strongly recommend downloading the key backup and keeping it safe offline. On mainnet, the application requires a backup before you can register a name.

3.4. You are solely responsible for all activity carried out with your keys, whether or not you authorized it.

3.5. **Q-Day protection is irreversible.** Once you turn it on for a Falcon account, your normal Solana (Ed25519) key can never again move that account's funds; only your Falcon key can. If you lose your Falcon key after turning it on, the funds cannot be recovered by anyone.

***

### 4. .Quantum IDs(`.quantum`)

4.1. **What a name is.** A `.quantum` name (for example `alice.quantum`) is:

* a subdomain of the `quantum` root in the SPL Name Service on Solana;
* a Metaplex Core NFT in the "bb84 .quantum names" collection;
* a **name wallet**, which only the Falcon-512 key bound to the name can spend.

Only Falcon keys seeded from a real quantum computer, with an on-chain `qproof` receipt, can be bound to a name.

4.2. **Not DNS, not Unstoppable Domains.** `.quantum` names exist only on Solana. They are not ICANN DNS domains and do not resolve in web browsers by default.

They are **not affiliated with the Unstoppable Domains&#x20;**`.quantum`**&#x20;extension** on Ethereum, or with any other `.quantum` naming system. Owning a `.quantum` name gives you no rights in any other system, brand or trademark.

4.3. **Registration fee.** Names are registered for **1 to 5 years**:

* **Price:** a per-year fee, shown in the application before you confirm. At launch it is 0.1 SOL per year.
* **Payment:** in SOL, paid to the bb84 fee receiver.
* **Network fees:** standard Solana network and priority fees apply on top.

Fees may change for future registrations and renewals; a change does not affect years already paid.

4.4. **Fees are non-refundable.** Registration and renewal fees are not refunded, including if a name later expires, is refused display under section 4.11, or if you stop using the Services.

4.5. **First come, first served.** We do not guarantee the availability of any name. Names must meet the rules enforced by the program: 1 to 32 characters, using only lowercase letters, digits and hyphens.

4.6. **Renewal, grace and re-registration.**

* **Renewing:** anyone can renew a name, up to 5 years ahead.
* **Grace period:** after the paid period ends, a **90-day grace period** starts, during which the name can still be renewed.
* **After the grace period:** the name **expires**. Anyone can register it again at the normal price, as a new generation with a new NFT and a new, empty name wallet. There is no premium for expired names.

4.7. **Expiry takes the name, never the money.** Funds left in an expired name's wallet stay under the control of the Falcon key that was bound to it. They do not pass to the next registrant.

4.8. **Selling and transferring names.** Names are NFTs and can be traded on Solana NFT marketplaces. How the name wallet changes hands depends on how the name moves:

* **Listed with Falcon:** when a name is listed through the application ("Falcon-listed") and sold, the buyer can bind their own Falcon key at once.
* **Moved without a Falcon listing:** if the NFT leaves the holder any other way (an unlisted sale, gift or transfer), the new holder can claim the name wallet only after a **time lock of about 7 days** (1,500,000 Solana slots).
  * During the lock, the previous holder's Falcon key can move the wallet's funds to safety.
  * It cannot take the name back.
* **Before you buy:** check the name's state in the application. Names that are not Falcon-listed carry this delay.
* **Royalties:** a **10% royalty** on secondary sales goes to the bb84 fee receiver. Enforcement depends on each marketplace's support for Metaplex royalties.

4.9. **Records.** You can attach public records to your name (for example avatar, links and addresses), up to 400 bytes. **Records are public on the blockchain.** Do not store personal or confidential information in them. Records written by a previous holder are not shown as the current holder's.

4.10. **Burned names.** If you burn a name's NFT, the name is marked as burned. The bound Falcon key can still move any funds left in its wallet.

4.11. **Names we will not serve.** We cannot take a name or its funds from you on-chain. We may, at our sole discretion:

* refuse to register;
* stop displaying names or records;
* replace the artwork or metadata link of names;
* stop serving metadata for names.

This applies to names or records that are offensive, impersonate a person, project or brand, infringe trademarks or other rights, or otherwise violate these Terms.

4.12. **What the administrators can change.** The bb84 administrator can change future fees, royalties and metadata links. The program's upgrade authority can upgrade the `.quantum` program. We intend to move upgrade control to a multisig. We will make reasonable efforts to announce material changes.

4.13. **No guarantee of value.** We make no guarantees regarding the future value, utility or liquidity of any `.quantum` name.

***

### 5. .pqc Names

5.1. `.pqc` names work the same way as `.quantum` names (section 4) and are currently available on **Solana devnet only**. Devnet `.pqc` names have no monetary value and may be reset.

5.2. If `.pqc` names launch on mainnet, section 4 will apply to them, with the fees, terms and collection details shown in the application at that time. Before launch we may update these Terms with any `.pqc`-specific rules.

5.3. Owning a `.pqc` name gives you no rights in any other naming system, brand or trademark.

***

### 6. Falcon Accounts and the Quantum Vault

6.1. **Registering a Falcon key.** Registering a Falcon key on Solana stores its public key with the registration slot and the `qproof` receipt of the quantum-computer run that seeded it. This record is public and permanent.

6.2. **The Quantum Vault.** It is a smart account controlled by your Falcon key. One Falcon signature can authorize Solana instructions from it (for example SOL and token transfers). The signature covers:

* the exact instructions;
* a nonce, so it cannot be replayed;
* an expiry slot.

6.3. **Check before you sign.** You are solely responsible for reviewing what you sign. The program executes exactly what your key signed.

6.4. **Relayer.** Where offered, the bb84 relayer submits Falcon-signed requests and pays the network fee. It does not hold your keys and cannot change your requests. We may refuse, rate-limit or stop relaying any request at any time. If the relayer is unavailable, you can submit transactions yourself.

6.5. **Faucet.** Faucets that hand out test SOL exist on devnet only and are rate-limited.

***

### 7. Quantum Computers, Randomness and Receipts

7.1. **Seed material.** bb84 uses bits measured on real quantum computers, currently Rigetti Cepheus-1-108Q through Amazon Braket and IBM Quantum systems, as seed material and as the subject of on-chain receipts.

**We are not affiliated with, endorsed by or sponsored by IBM, Amazon Web Services, Rigetti or any other hardware provider.**

7.2. **What the quantum origin means.** The security of your keys comes from the Falcon-512 algorithm and from the randomness mixed in by your own device. The quantum-computer origin of the seed is an auditable record of provenance.

**It is not a guarantee of security.** We do not warrant that any key, signature scheme or system is secure against present or future attacks, including attacks by quantum computers.

7.3. **What receipts prove.** A `qproof` receipt records that results were submitted for a named job. Small quantum results can also be produced by classical computers, so a receipt is not proof that quantum hardware was required.

7.4. **Randomness.** Quantum-seeded randomness from `qentropy` is provided as is. Do not rely on it where a regulated or certified source of randomness is required, for example for gambling.

***

### 8. Smart Contract and Blockchain Risks

8.1. **Smart contract risk.** The Services rely on Solana programs:

* `quantum_names`, `qpt`, `qproof`, `qentropy`, `qsim`;
* third-party programs, including Metaplex Core and the SPL Name Service.

They have been tested but may contain bugs or vulnerabilities that cause the loss of names, funds or data. We do not warrant that they have been reviewed or audited by any third party.

8.2. **Irreversible transactions.** Blockchain transactions are final. We cannot reverse, cancel or modify any on-chain transaction, including registrations, renewals, transfers, sales, spends or Q-Day activation.

8.3. **Network risk.** The Solana network may be congested, halted or changed by its validators and developers. We are not responsible for network outages, fee changes or protocol changes.

8.4. **Software risk.** Wallets, marketplaces, RPC providers, IPFS gateways and other third-party services may fail, change or display names incorrectly. We are not responsible for them.

***

### 9. No Financial Advice

9.1. **We are not a financial institution, exchange, broker or investment advisor.** Nothing in the Services is financial, legal or tax advice.

9.2. **Your obligations.** You are solely responsible for any taxes and regulatory obligations arising from your use of the Services.

***

### 10. The $BB84 Token

10.1. **What it is.** $BB84 is the token of the bb84 ecosystem: a Token-2022 token on Solana with a fixed supply of 1 billion, intended for use across bb84's products.

Its allocation, vesting, liquidity lock and launch plan are published on our [Tokenomics page](https://bb84.live/tokenomics). They may change before launch; the page in force at the time governs.

10.2. **Presale and launch platforms.** The presale runs on the Solrocket launchpad, and the launch on Raydium. Liquidity and vesting locks use Streamflow. These platforms are operated by third parties under their own terms. We are not responsible for their operation, availability, fees or security.

10.3. **Not an investment.** $BB84 is offered as a utility token for the bb84 ecosystem. Buying, holding or receiving it:

* does **not** give you ownership, equity, profit share, dividends or governance rights in bb84, unless we expressly state otherwise in writing;
* does **not** entitle you to any return.

We make **no promise** that the token will have value, liquidity, a listing on any exchange or aggregator (including centralized exchanges, CoinMarketCap or CoinGecko), staking rewards, or any particular use.

10.4. **Risks.** Token prices can be extremely volatile, and you may lose value you spend. Other risks include:

* smart-contract bugs;
* market manipulation by others;
* regulatory changes that limit or prohibit the token in your jurisdiction.

10.5. **Your responsibility.** You are solely responsible for determining whether you may lawfully buy, hold or sell $BB84 in your jurisdiction. **You must not take part in the presale or acquire the token if doing so is unlawful where you live or are a resident**, including jurisdictions under sanctions.

10.6. **No refunds.** Presale purchases and token transactions are final and non-refundable, except where we expressly state otherwise or where the law requires.

10.7. **Fake tokens and scams.** Only token and contract addresses announced on our official channels ([bb84.live](https://bb84.live), [x.com/pro_bb84](https://x.com/pro_bb84) and [t.me/bb84live](https://t.me/bb84live)) are ours. We will never ask for your private keys or seed phrase.

***

### 11. Prohibited Uses

You agree not to use the Services to:

11.1. Violate any applicable law, regulation or third-party right.

11.2. Register names in bad faith, impersonate any person, project or brand, or infringe trademarks.

11.3. Conduct fraud, phishing, scams or market manipulation, including misleading buyers about a name's state or wallet.

11.4. Distribute malware or attack, overload or circumvent the Services' security, rate limits or access controls, including the relayer, faucets and RPC proxy.

11.5. Use the Services for money laundering, terrorist financing or sanctions evasion.

11.6. Store unlawful, harmful or infringing content in name records or metadata.

We may suspend or refuse access to the Services for any user or name that violates these Terms, without refund.

***

### 12. Intellectual Property and Open Source

12.1. The bb84 name, logos, website content and artwork are the property of bb84 and its contributors.

12.2. Some bb84 software is published under open-source licenses (for example `solana-qsim` under the MIT License). Third-party components are used under their own licenses, including blueshift's `solana-falcon512` and `falcon-rust`. Those licenses govern your use of that code.

12.3. You keep any rights you have in the content of your records. By publishing records or using a name, you grant us a limited, non-exclusive license to display your name, records and NFT metadata in order to operate the Services.

***

### 13. Disclaimer of Warranties

13.1. THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT.

13.2. WE DO NOT WARRANT THAT THE SERVICES, THE SMART CONTRACTS OR ANY CRYPTOGRAPHIC SCHEME WILL BE UNINTERRUPTED, ERROR-FREE, SECURE OR RESISTANT TO ANY PRESENT OR FUTURE ATTACK.

13.3. WE DO NOT WARRANT THE ACCURACY OF ANY ON-CHAIN DATA, QUANTUM-COMPUTER RESULT, RECEIPT, RANDOM VALUE OR THIRD-PARTY SERVICE ACCESSED THROUGH THE SERVICES.

***

### 14. Limitation of Liability

14.1. TO THE MAXIMUM EXTENT PERMITTED BY LAW, BB84 AND ITS FOUNDERS, CONTRIBUTORS AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, INCLUDING LOSS OF FUNDS, KEYS, NAMES, TOKENS, DATA, PROFITS OR BUSINESS OPPORTUNITY, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE SERVICES.

14.2. IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE FEES YOU PAID TO US IN THE 12 MONTHS PRECEDING THE CLAIM.

14.3. THIS LIMITATION APPLIES WHETHER THE LIABILITY IS BASED ON CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY OR ANY OTHER BASIS, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

14.4. SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES. IN SUCH JURISDICTIONS, OUR LIABILITY SHALL BE LIMITED TO THE FULLEST EXTENT PERMITTED BY LAW.

***

### 15. Indemnification

You agree to indemnify, defend and hold harmless bb84 and its founders, contributors and affiliates from and against any claims, liabilities, damages, losses and expenses (including reasonable legal fees) arising out of or in connection with:

* your use of the Services;
* your violation of these Terms or of any applicable law;
* any name you register, any record you publish or any transaction you sign;
* any third-party claim related to your name, records or keys.

***

### 16. Changes to These Terms

16.1. We may modify these Terms at any time. Changes take effect when the updated Terms are posted, with a new "Last Updated" date.

16.2. For material changes, we will make reasonable efforts to notify users. The `.quantum` application asks you to accept the Terms again when they change.

16.3. Your continued use of the Services after changes are posted constitutes acceptance of the revised Terms.

***

### 17. Suspension and Termination

17.1. We may suspend or stop any off-chain part of the Services at any time, with or without notice, including the websites, relayer, metadata pinning and RPC proxy.

17.2. Your names, Falcon keys and funds stay on the Solana blockchain regardless. You can still use them with your own keys and other compatible software, but bb84 applications and relayer services may no longer be available.

***

### 18. Governing Law and Dispute Resolution

18.1. These Terms shall be governed by and construed in accordance with applicable law, without regard to conflict of law principles.

18.2. Any disputes arising from or relating to these Terms or your use of the Services shall first be resolved through good-faith negotiation. If negotiation fails, disputes shall be resolved through binding arbitration in accordance with the rules of a mutually agreed arbitration body.

18.3. You agree to waive any right to participate in a class action lawsuit or class-wide arbitration against bb84.

***

### 19. Miscellaneous

19.1. If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.

19.2. Our failure to enforce any provision of these Terms shall not be deemed a waiver of that provision.

19.3. These Terms, together with the [Privacy Policy](https://docs.bb84.live/#/privacy-policy), constitute the entire agreement between you and bb84 regarding your use of the Services.

***

### Contact

For questions about these Terms, reach out to us on [X](https://x.com/pro_bb84). Official channels: [bb84.live](https://bb84.live), [x.com/pro_bb84](https://x.com/pro_bb84) and [t.me/bb84live](https://t.me/bb84live).