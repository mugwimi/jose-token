# JoseToken (JST) — ERC-20 Token

![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity)
![Hardhat](https://img.shields.io/badge/Hardhat-2.22-yellow)
![Tests](https://img.shields.io/badge/Tests-33%20passing-brightgreen)
![Network](https://img.shields.io/badge/Network-Sepolia-blue)
![License](https://img.shields.io/badge/License-MIT-green)

A production-quality ERC-20 token built with Solidity and OpenZeppelin.
Deployed and verified on Ethereum Sepolia testnet.

---

## Live deployment

| | |
|---|---|
| **Contract address** | [`0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65`](https://sepolia.etherscan.io/address/0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65) |
| **Verified source code** | [View on Etherscan](https://sepolia.etherscan.io/address/0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65#code) |
| **Token tracker** | [JoseToken (JST)](https://sepolia.etherscan.io/token/0xc6Ecbd99f335cb74b9fCFf2a93800c5018698D65) |
| **Network** | Ethereum Sepolia Testnet |
| **Token standard** | ERC-20 |

---

## Features

| Feature | Description |
|---|---|
| **Minting** | Owner can mint up to the 1,000,000 JST hard cap |
| **Burning** | Any holder can permanently burn their tokens |
| **Pause** | Owner can pause all transfers in an emergency |
| **Holder tracking** | Contract tracks all unique token holders on-chain |
| **Max supply cap** | Hard-coded 1,000,000 JST — cannot be exceeded |
| **OpenZeppelin** | Built on battle-tested ERC20, Ownable, Pausable contracts |

---

## Token details
---
Name            JoseToken

Symbol          JST

Decimals        18

Initial supply  100,000 JST

Max supply      1,000,000 JST

Network         Ethereum Sepolia

Compiler        Solidity 0.8.20

## Tech stack

- **Smart contract** — Solidity 0.8.20
- **Framework** — Hardhat 2.22
- **Libraries** — OpenZeppelin Contracts 5.x
- **Frontend** — React 18 + Vite + Ethers.js v6
- **Testing** — Hardhat + Chai + Ethers.js
- **Deployment** — Alchemy RPC + Hardhat deploy
- **Verification** — Etherscan API

---

## Test coverage
JoseToken

Deployment

✔ has correct name

✔ has correct symbol

✔ has 18 decimals

✔ mints initial supply to owner

✔ sets correct total supply

✔ sets correct max supply

✔ sets owner correctly

✔ is not paused on deploy

Minting

✔ owner can mint tokens

✔ emits TokensMinted event

✔ non-owner cannot mint

✔ cannot mint beyond max supply

✔ remainingSupply decreases after mint

Transfers

✔ transfers tokens between accounts

✔ fails with insufficient balance

✔ updates both balances correctly

Burning

✔ holder can burn their own tokens

✔ reduces total supply on burn

✔ cannot burn more than balance

Pause

✔ owner can pause

✔ owner can unpause

✔ transfers fail when paused

✔ transfers succeed after unpause

✔ non-owner cannot pause

✔ emits ContractPaused event

✔ emits ContractUnpaused event

Holders

✔ tracks owner as initial holder

✔ adds new holder on transfer

✔ tracks holder count correctly

✔ does not double-count existing holders

Approvals

✔ approves spender correctly

✔ transferFrom works with approval

✔ fails transferFrom without approval
33 passing

---

## Project structure

jose-token/

├── contracts/

│   └── JoseToken.sol          # ERC-20 token contract

├── scripts/

│   └── deploy.js              # Hardhat deploy script

├── test/

│   └── JoseToken.test.js      # 33 unit tests

├── frontend/

│   ├── src/

│   │   ├── App.jsx            # Main React component

│   │   ├── hooks/

│   │   │   └── useJoseToken.js  # Web3 connection hook

│   │   └── components/

│   │       ├── StatCard.jsx   # Stats display

│   │       └── ActionCard.jsx # Action forms

│   └── package.json

├── hardhat.config.js

└── README.md

---

## Run locally

### Prerequisites

- Node.js 22+
- MetaMask browser extension
- Alchemy account (for Sepolia RPC)

### Setup

```bash
git clone https://github.com/mugwimi/jose-token.git
cd jose-token
npm install
```

### Create `.env`

```bash
ALCHEMY_SEPOLIA_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_KEY
```

### Run tests

```bash
npx hardhat test
```

### Deploy to Sepolia

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Verify on Etherscan

```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS 100000
```

### Run frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` and connect MetaMask on Sepolia.

---

## Smart contract architecture

JoseToken

├── ERC20          (transfer, approve, allowance)

├── ERC20Burnable  (burn, burnFrom)

├── ERC20Pausable  (pause all transfers)

└── Ownable        (mint, pause, unpause — owner only)

---

## Author

**Jose** — Blockchain developer  
Building on Ethereum · Targeting Coinbase, Ripple, Binance.US  
William Jessup University · San Jose, CA · August 2026

---

## License

MIT