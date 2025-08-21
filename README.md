# Decentralized Supply Chain Tracker (Hardhat + React)

Blockchain-based DApp to track products across manufacturer → distributor → retailer.

## Stack
- Solidity (Hardhat)
- React (Vite)
- Ethers.js
- MetaMask

## Setup

### 1) Backend
```bash
npm install
cp .env.example .env   # fill PRIVATE_KEY and RPC_URL
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
