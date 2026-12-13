
const fs = require("fs");
const solc = require("solc");
const { ethers } = require("ethers");

async function main() {
    console.log("Starting EtherCert V2 Deployment...");

    const source = fs.readFileSync(
        "EtherCertV2.sol", "utf8"
    );

    const input = {
        language: "Solidity",
        sources: {
            "EtherCertV2.sol": {
                content: source
            }
        },
        settings: {
            evmVersion: "shanghai",
            outputSelection: {
                "*": {
                    "*": ["abi", "evm.bytecode"]
                }
            }
        }
    };

    const output = JSON.parse(
        solc.compile(JSON.stringify(input))
    );

    const errors = (output.errors || []).filter(
        e => e.severity === "error"
    );

    if (errors.length > 0) {
        throw new Error(
            errors.map(e => e.formattedMessage).join("\n")
        );
    }

    const compiled =
        output.contracts["EtherCertV2.sol"]["EtherCertV2"];

    const provider = new ethers.JsonRpcProvider(
        "http://127.0.0.1:8545"
    );

    const network = await provider.getNetwork();

    if (network.chainId !== 1337n) {
        throw new Error("Incorrect local network");
    }

    const signer = await provider.getSigner(0);

    console.log("Admin:", await signer.getAddress());

    const factory = new ethers.ContractFactory(
        compiled.abi,
        compiled.evm.bytecode.object,
        signer
    );

    const contract = await factory.deploy();

    await contract.waitForDeployment();

    const address = await contract.getAddress();

    console.log("\nDeployment Successful!");
    console.log("Contract Address:", address);
    console.log("Network: Local Ganache");
    console.log("Chain ID: 1337");
}

main().catch(error => {
    console.error("Deployment Failed:", error.message);
    process.exitCode = 1;
});
