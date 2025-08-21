import React, { useState } from "react";
import { getContract } from "../lib/ethers";

export default function TransferOwnership({ contractAddress }) {
  const [id, setId] = useState("");
  const [newOwner, setNewOwner] = useState("");

  async function transfer() {
    const contract = getContract(contractAddress);
    const tx = await contract.transferOwnership(id, newOwner);
    await tx.wait();
    alert("Ownership transferred!");
  }

  return (
    <div>
      <h2>Transfer Ownership</h2>
      <input placeholder="Product ID" value={id} onChange={(e) => setId(e.target.value)} />
      <input placeholder="New Owner Address" value={newOwner} onChange={(e) => setNewOwner(e.target.value)} />
      <button onClick={transfer}>Transfer</button>
    </div>
  );
}
