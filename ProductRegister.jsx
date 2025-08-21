import React, { useState } from "react";
import { getContract } from "../lib/ethers";

export default function ProductRegister({ contractAddress }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  async function register() {
    const contract = getContract(contractAddress);
    const tx = await contract.registerProduct(id, name, details);
    await tx.wait();
    alert("Product registered!");
  }

  return (
    <div>
      <h2>Register Product</h2>
      <input placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} />
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Details" value={details} onChange={(e) => setDetails(e.target.value)} />
      <button onClick={register}>Register</button>
    </div>
  );
}
