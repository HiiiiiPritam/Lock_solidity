require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    compilers: [
      {
        version: "0.6.0",
        settings: {
          
        },
      },
      {
        version: "0.8.25",
        settings: {
          
        },
      },
    ],
    overrides: {
      "contracts/Lock.sol": {
        version: "0.8.28",
        settings: {
          
        },
      },
    },
  },
  networks: {
    hardhat: {
      // url: "http://127.0.0.1:8545",
      // accounts:[
      //   "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"
      // ],
      // chainId: 31337,
    },
    sepolia: {
      url: `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`,
      chainId: 11155111,
      accounts: [process.env.SEPOLIA_PRIVATE_KEY],
    },
  },
  etherscan: {
    apiKey: {
      sepolia: process.env.ETHERSCAN_API_KEY,
    },
  },

};

