import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { ABI, CONTRACT_ADDRESS } from "../chatABI";

export default function useChatContract() {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);


  const connectWallet = async () => {
    if (!window.ethereum) return alert("Please install Metamask!");

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts"
    });

    const acc = accounts[0];
    setAccount(acc);

    const _provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await _provider.getSigner();
    const _contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

    setProvider(_provider);
    setContract(_contract);
  };

  // listen if account changes
  useEffect(() => {
    if (!window.ethereum) return;
    
    const handleAccountsChanged = async (accounts) => {
      const acc = accounts[0];
      setAccount(acc);

      const _provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await _provider.getSigner();
      const newContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      
      setProvider(_provider);
      setContract(newContract);
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
    };
  }, []);

  return { provider, contract, account, connectWallet };
}
