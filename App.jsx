import React, { useState } from "react";
import ProductRegister from "./components/ProductRegister";
import TransferOwnership from "./components/TransferOwnership";
import ProductView from "./components/ProductView";

export default function App() {
  const [contractAddress, setContractAddress] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📦 Supply Chain Tracker</h1>
      <input
        type="text"
        placeholder="Contract Address"
        value={contractAddress}
        onChange={(e) => setContractAddress(e.target.value)}
        style={{ width: "400px", padding: "8px" }}
      />
      <ProductRegister contractAddress={contractAddress} />
      <TransferOwnership contractAddress={contractAddress} />
      <ProductView contractAddress={contractAddress} />
    </div>
  );
}
