require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
    // Connect to Ganache
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

    // Use your MetaMask-imported account
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    console.log("Wallet address:", await wallet.getAddress());

    // Create a simple transaction
    const tx = {
        to: process.env.RECEIVER_ADDRESS, // another Ganache account
        value: ethers.parseEther("10"), // 10 ETH
    };

    console.log(" Sending transaction...");
    const txResponse = await wallet.sendTransaction(tx);

    console.log(" Waiting for confirmation...");
    await txResponse.wait();

    console.log(" Transaction successful:", txResponse.hash);
}

main().catch((err) => {
    console.error("❌ Error:", err.message);
});
