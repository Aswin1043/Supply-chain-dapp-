import React, { useState } from "react";
import { getContract } from "../lib/ethers";

export default function ProductView({ contractAddress }) {
  const [id, setId] = useState("");
  const [product, setProduct] = useState(null);

  async function fetchProduct() {
    const contract = getContract(contractAddress);
    const data = await contract.getProduct(id);
    setProduct({
      name: data[0],
      details: data[1],
      owner: data[2],
      createdAt: new Date(Number(data[3]) * 1000).toLocaleString(),
    });
  }

  return (
    <div>
      <h2>View Product</h2>
      <input placeholder="Product ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={fetchProduct}>Fetch</button>

      {product && (
        <div>
          <p><b>Name:</b> {product.name}</p>
          <p><b>Details:</b> {product.details}</p>
          <p><b>Owner:</b> {product.owner}</p>
          <p><b>Created At:</b> {product.createdAt}</p>
        </div>
      )}
    </div>
  );
}
