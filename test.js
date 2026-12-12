const fs = require("fs");
const solc = require("solc");
const { ethers } = require("ethers");
const assert = require("node:assert/strict");

async function expectRevert(action, reason) {
    await assert.rejects(action, (error) => {
        return error.code === "CALL_EXCEPTION" &&
            error.message.includes(reason);
    });
}

async function main() {

    console.log("=== EtherCert V2 Testing ===");

    const provider = new ethers.JsonRpcProvider(
        "http://127.0.0.1:8545"
    );

    const admin = await provider.getSigner(0);
    const user = await provider.getSigner(1);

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

    const errors = (output.errors || [])
        .filter(e => e.severity === "error");

    if (errors.length) {
        throw new Error(
            errors.map(e => e.formattedMessage).join("\n")
        );
    }

    const compiled =
        output.contracts["EtherCertV2.sol"]["EtherCertV2"];

    const factory = new ethers.ContractFactory(
        compiled.abi,
        compiled.evm.bytecode.object,
        admin
    );

    const contract = await factory.deploy();

    await contract.waitForDeployment();

    console.log("Test contract deployed:");
    console.log(await contract.getAddress());

    // TEST 1: Issue Certificate

    await (await contract.addCertificate(
        "TEST001",
        "Demo Student",
        "Blockchain Technology"
    )).wait();

    assert.equal(await contract.totalCertificates(), 1n);
    assert.equal(
        await contract.certificateStatus("TEST001"),
        "Valid"
    );

    console.log("PASS: Certificate Issuance");

    // TEST 2: Duplicate Certificate

    await expectRevert(
        () => contract.addCertificate.staticCall(
            "TEST001",
            "Demo Student",
            "Blockchain Technology"
        ),
        "Certificate ID already exists"
    );

    console.log("PASS: Duplicate Certificate Prevention");

    // TEST 3: Unauthorized Revocation

    await expectRevert(
        () => contract.connect(user)
            .revokeCertificate.staticCall("TEST001"),
        "Only admin allowed"
    );

    console.log("PASS: Unauthorized Revocation Blocked");

    // TEST 4: Verify Certificate

    const result = await contract.verifyCertificate(
        "TEST001"
    );

    assert.equal(result[0], "Demo Student");
    assert.equal(result[1], "Blockchain Technology");
    assert.equal(result[2], true);

    console.log("PASS: Certificate Verification");

    // TEST 5: Authorized Revocation

    await (await contract.revokeCertificate(
        "TEST001"
    )).wait();

    assert.equal(
        await contract.certificateStatus("TEST001"),
        "Revoked"
    );

    console.log("PASS: Authorized Revocation");

    // TEST 6: Invalid Certificate

    assert.equal(
        await contract.certificateStatus("INVALID001"),
        "Not Found"
    );

    console.log("PASS: Invalid Certificate Detection");

    console.log("============================");
    console.log("ALL 6 TESTS PASSED");
    console.log("============================");

    provider.destroy();
}

main().catch(error => {
    console.error("TEST FAILED:", error.message);
    process.exit(1);
});