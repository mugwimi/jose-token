const { ethers } = require("hardhat");

async function main() {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  Deploying JoseToken (JST)");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  const [deployer] = await ethers.getSigners();
  const balance = await ethers.provider.getBalance(deployer.address);

  console.log("Deployer :", deployer.address);
  console.log("Balance  :", ethers.formatEther(balance), "ETH\n");

  const INITIAL_SUPPLY = 100_000;

  const JoseToken = await ethers.getContractFactory("JoseToken");
  const token = await JoseToken.deploy(INITIAL_SUPPLY);
  await token.waitForDeployment();

  const address = await token.getAddress();

  console.log("✅ JoseToken deployed!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Contract address :", address);
  console.log("Initial supply   :", INITIAL_SUPPLY.toLocaleString(), "JST");
  console.log("Max supply       : 1,000,000 JST");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  console.log("Next steps:");
  console.log("1. Verify on Etherscan:");
  console.log(`   npx hardhat verify --network sepolia ${address} ${INITIAL_SUPPLY}`);
  console.log("2. Update CONTRACT_ADDRESS in frontend/app.js with:", address);
  console.log("3. Add JST to MetaMask using:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});