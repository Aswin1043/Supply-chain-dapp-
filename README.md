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
```

### 2) Frontend
After deploy, copy:
```
artifacts/contracts/SupplyChain.sol/SupplyChain.json → frontend/src/abi/SupplyChain.json
```

Then:
```bash
cd frontend
npm install
npm run dev
```
