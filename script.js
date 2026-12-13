const contractAddress = "0xe78A0F7E598Cc8b0Bb87894B0F60dD2a88d6a8Ab";

const provider = new ethers.JsonRpcProvider(
    "http://127.0.0.1:8545"
);

const abi = [
    "function owner() view returns (address)",
    "function addCertificate(string,string,string)",
    "function verifyCertificate(string) view returns (string,string,bool)",
    "function revokeCertificate(string)",
    "function certificateStatus(string) view returns (string)"
];

const contract = new ethers.Contract(
    contractAddress,
    abi,
    provider
);

let adminContract = null;
let verifiedCertificate = null;

// Display Result

function showResult(id, message, color) {
    const element = document.getElementById(id);

    element.style.color = color;
    element.style.whiteSpace = "pre-line";
    element.textContent = message;
}

// Connect Admin

async function connectAdmin() {
    try {
        const owner = await contract.owner();

        const signer = await provider.getSigner(owner);

        adminContract = contract.connect(signer);

        showResult(
            "adminStatus",
            "Admin Connected Successfully!\n" + owner,
            "#22c55e"
        );

    } catch (error) {
        adminContract = null;

        showResult(
            "adminStatus",
            "Admin Connection Failed!",
            "#ef4444"
        );

        console.error(error);
    }
}

// Verify Certificate

async function verifyCertificate() {

    const id = document
        .getElementById("certificateID")
        .value.trim();

    verifiedCertificate = null;

    document.getElementById(
        "certificateActions"
    ).hidden = true;

    document.getElementById("qrcode").innerHTML = "";

    if (!id) {
        showResult(
            "result",
            "Please enter Certificate ID!",
            "orange"
        );
        return;
    }

    try {

        showResult(
            "result",
            "Verifying Certificate...",
            "#38bdf8"
        );

        const status = await contract.certificateStatus(id);

        if (status === "Revoked") {
            showResult(
                "result",
                "Certificate Revoked!",
                "#ef4444"
            );
            return;
        }

        if (status === "Not Found") {
            showResult(
                "result",
                "Certificate Not Found!",
                "#ef4444"
            );
            return;
        }

        const data = await contract.verifyCertificate(id);

        if (data[2]) {

            verifiedCertificate = {
                id: id,
                name: data[0],
                course: data[1]
            };

            showResult(
                "result",
                "Certificate Verified Successfully!\n\n" +
                "Student Name: " + data[0] + "\n" +
                "Course: " + data[1] + "\n" +
                "Certificate ID: " + id,
                "#22c55e"
            );

            document.getElementById(
                "certificateActions"
            ).hidden = false;

        } else {
            showResult(
                "result",
                "Invalid Certificate!",
                "#ef4444"
            );
        }

    } catch (error) {

        showResult(
            "result",
            "Blockchain Connection or Contract Error!",
            "#ef4444"
        );

        console.error(error);
    }
}

// Issue Certificate

async function issueCertificate() {

    if (!adminContract) {
        showResult(
            "issueResult",
            "Please Connect Admin First!",
            "orange"
        );
        return;
    }

    const id = document
        .getElementById("newCertificateID")
        .value.trim();

    const name = document
        .getElementById("studentName")
        .value.trim();

    const course = document
        .getElementById("courseName")
        .value.trim();

    if (!id || !name || !course) {
        showResult(
            "issueResult",
            "Please fill all fields!",
            "orange"
        );
        return;
    }

    try {

        showResult(
            "issueResult",
            "Issuing Certificate...",
            "#38bdf8"
        );

        const tx = await adminContract.addCertificate(
            id,
            name,
            course
        );

        await tx.wait();

        showResult(
            "issueResult",
            "Certificate Issued Successfully!\n\n" +
            "Certificate ID: " + id + "\n" +
            "Student: " + name + "\n" +
            "Course: " + course + "\n\n" +
            "Transaction Hash:\n" + tx.hash,
            "#22c55e"
        );

        document.getElementById("newCertificateID").value = "";
        document.getElementById("studentName").value = "";
        document.getElementById("courseName").value = "";

    } catch (error) {

        showResult(
            "issueResult",
            error.shortMessage || "Certificate Issue Failed!",
            "#ef4444"
        );

        console.error(error);
    }
}

// Revoke Certificate

async function revokeCertificate() {

    if (!adminContract) {
        showResult(
            "revokeResult",
            "Please Connect Admin First!",
            "orange"
        );
        return;
    }

    const id = document
        .getElementById("revokeID")
        .value.trim();

    if (!id) {
        showResult(
            "revokeResult",
            "Enter Certificate ID!",
            "orange"
        );
        return;
    }

    if (!confirm("Revoke certificate " + id + "?")) {
        return;
    }

    try {

        showResult(
            "revokeResult",
            "Revoking Certificate...",
            "#38bdf8"
        );

        const tx = await adminContract.revokeCertificate(id);

        await tx.wait();

        if (verifiedCertificate?.id === id) {
            verifiedCertificate = null;

            document.getElementById(
                "certificateActions"
            ).hidden = true;

            showResult(
                "result",
                "Certificate Revoked!",
                "#ef4444"
            );
        }

        showResult(
            "revokeResult",
            "Certificate Revoked Successfully!\n\n" +
            "Certificate ID: " + id + "\n\n" +
            "Transaction Hash:\n" + tx.hash,
            "#22c55e"
        );

        document.getElementById("revokeID").value = "";

    } catch (error) {

        showResult(
            "revokeResult",
            error.shortMessage || "Revocation Failed!",
            "#ef4444"
        );

        console.error(error);
    }
}

// Generate QR Code

async function generateQR() {

    if (!verifiedCertificate) {
        return;
    }

    try {
        const status = await contract.certificateStatus(
            verifiedCertificate.id
        );

        if (status !== "Valid") {
            alert("Certificate is no longer valid.");
            return;
        }

        const qr = document.getElementById("qrcode");

        qr.innerHTML = "";
        qr.style.backgroundColor = "#ffffff";
        qr.style.padding = "24px";
        qr.style.width = "fit-content";
        qr.style.margin = "20px auto";

        new QRCode(qr, {
            text:
                "EtherCert V2 Demo\n" +
                "Certificate ID: " + verifiedCertificate.id,
            width: 300,
            height: 300,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });

    } catch (error) {
        console.error(error);
        alert("Unable to generate QR Code.");
    }
}

// Download Certificate PDF

async function downloadCertificate() {

    if (!verifiedCertificate) {
        return;
    }

    const record = { ...verifiedCertificate };

    try {
        const status = await contract.certificateStatus(record.id);

        if (status !== "Valid") {
            alert("Certificate is no longer valid.");
            return;
        }
    } catch (error) {
        alert("Unable to check certificate status.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF("landscape");

    doc.setFillColor(17, 24, 39);
    doc.rect(0, 0, 297, 210, "F");

    doc.setDrawColor(56, 189, 248);
    doc.setLineWidth(1.5);
    doc.rect(10, 10, 277, 190);

    doc.setTextColor(56, 189, 248);
    doc.setFontSize(36);
    doc.text("EtherCert", 148.5, 35, {
        align: "center"
    });

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(25);

    doc.text("DEMO CERTIFICATE RECORD", 148.5, 58, {
        align: "center"
    });

    doc.setFontSize(16);

    doc.text(
        "The following record was verified on the local blockchain:",
        148.5,
        80,
        { align: "center" }
    );

    doc.setFontSize(28);

    doc.text(record.name, 148.5, 105, {
        align: "center"
    });

    doc.setFontSize(20);

    doc.text(record.course, 148.5, 125, {
        align: "center"
    });

    doc.setFontSize(15);

    doc.text(
        "Certificate ID: " + record.id,
        148.5,
        145,
        { align: "center" }
    );

    doc.setTextColor(34, 197, 94);

    doc.text(
        "Blockchain Record Verified",
        148.5,
        160,
        { align: "center" }
    );

    doc.setTextColor(148, 163, 184);
    doc.setFontSize(12);

    doc.text(
        "Academic Field Project - Not an Official Qualification",
        148.5,
        180,
        { align: "center" }
    );

    doc.text(
        "Developed by Tanishq Sonawane",
        148.5,
        190,
        { align: "center" }
    );

    doc.save("EtherCert-" + record.id + ".pdf");
}

