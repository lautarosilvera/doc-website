---
updatedAt: 2026-10-28T21:09:28.000Z
agentTools:
  projectIndex: https://docs.nexq.pro/llms.txt
---

> **Chain.** nexq accounts are moving to BNB Smart Chain testnet. The signature is ML-DSA-44, checked by precompile `0x71`, inside an ERC-4337 account. A bundler submits the transaction and cannot spend the funds. The steps below describe the earlier Solana deployment. They are not the BSC flow, and those program addresses are not BSC contracts.

# Hardware

# Hardware

## Real quantum computers. Not simulators.

nexq circuits run on real quantum processors in the cloud, through IBM Quantum and Amazon Braket. Every job's circuit hash, backend and result hash are recorded on Solana.

| Quantum processors | Vendors | Technologies |
| ------------------ | ------- | ------------ |
| 12                 | 6       | 4            |

## Already run: real jobs, settled on Solana

* **Quantum randomness on IBM.** Random bits measured on `ibm_fez` through IBM Quantum, committed and revealed on Solana devnet, and checked by a public script.
* **GHZ-5 on Rigetti.** A five-qubit entangled state run on Rigetti Cepheus-1-108Q through Amazon Braket. The counts were scored on-chain by the nexq circuit simulator (fidelity 0.70), and forged counts were rejected on-chain.

## IBM Quantum: 6 superconducting QPUs

| QPU                        | Vendor | Technology      | Qubits |
| -------------------------- | ------ | --------------- | ------ |
| `ibm_fez` (first nexq run) | IBM    | Superconducting | 156    |
| `ibm_pittsburgh`           | IBM    | Superconducting | 156    |
| `ibm_kingston`             | IBM    | Superconducting | 156    |
| `ibm_marrakesh`            | IBM    | Superconducting | 156    |
| `ibm_boston`               | IBM    | Superconducting | 156    |
| `ibm_phoenix`              | IBM    | Superconducting | 120    |

## Amazon Braket: 6 QPUs from 5 vendors

| QPU                          | Vendor  | Technology            | Qubits    |
| ---------------------------- | ------- | --------------------- | --------- |
| `Cepheus-1-108Q` (GHZ-5 run) | Rigetti | Superconducting       | 107       |
| `Garnet`                     | IQM     | Superconducting       | 20        |
| `Emerald`                    | IQM     | Superconducting       | 54        |
| `Forte 1`                    | IonQ    | Trapped ion           | 36        |
| `IBEX Q1`                    | AQT     | Trapped ion           | 12        |
| `Aquila` (analog only)       | QuEra   | Neutral atom (analog) | 256 atoms |

## How we use it

* **Four technologies.** Superconducting (IBM, Rigetti, IQM), trapped ion (IonQ, AQT) and neutral atoms (QuEra). QuEra Aquila is analog and doesn't run gate circuits.
* **Many shots, one job.** Randomness is batched into a single job with many shots, so one QPU run serves many requests.
* **Checked on-chain.** Results are scored by nexq's on-chain circuit simulator, a classical check of the counts a QPU returned.

*Availability as of October 27, 2026  status and queues change constantly. Hardware access through IBM Quantum and Amazon Braket. nexq isn't affiliated with or endorsed by IBM, Amazon, Rigetti, IQM, IonQ, AQT or QuEra.*