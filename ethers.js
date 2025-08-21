import { ethers } from "ethers";
import abi from "../abi/SupplyChain.json";

export function getContract(contractAddress) {
  if (!window.ethereum) throw new Error("MetaMask not found");
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = provider.getSigner();
  return new ethers.Contract(contractAddress, abi.abi, signer);
}
