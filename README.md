# EtherCert V2

### Blockchain-Based Academic Certificate Verification System

![Ethereum](https://img.shields.io/badge/Ethereum-Blockchain-blue)
![Solidity](https://img.shields.io/badge/Solidity-Smart%20Contract-black)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-yellow)
![Status](https://img.shields.io/badge/Status-Academic%20Prototype-green)

## Project Overview

EtherCert V2 is a blockchain-based academic certificate verification system developed as an academic field project.

The system uses Ethereum smart contracts to issue, verify and revoke academic certificate records. It demonstrates how blockchain technology can help prevent duplicate certificate records and support transparent verification.

## Key Features

- Blockchain-based certificate issuance
- Public certificate verification
- Admin dashboard
- Owner-based access control
- Certificate revocation
- Duplicate certificate prevention
- Invalid certificate detection
- QR code generation
- PDF certificate record generation
- Transaction hash display
- Dark-themed user interface

## Technologies Used

| Technology | Purpose |
|---|---|
| Ethereum | Blockchain network |
| Solidity | Smart contract development |
| Ethers.js | Blockchain interaction |
| HTML5 | Website structure |
| CSS3 | User interface design |
| JavaScript | Application functionality |
| Remix IDE | Smart contract development and deployment |
| Node.js | Development environment |
| QR Code | Certificate information sharing |
| PDF Generation | Downloadable demo certificate records |

## System Architecture

```mermaid
flowchart TD
    A[Admin] --> B[Admin Dashboard]
    U[User] --> C[Verification Interface]
    B --> D[Ethers.js]
    C --> D
    D --> E[Local Ethereum Network]
    E --> F[EtherCert V2 Smart Contract]
    F --> G[Certificate Records]
    C --> H[QR Code Generation]
    C --> I[PDF Generation]
```

## Smart Contract Functions

| Function | Description |
|---|---|
| addCertificate() | Issues a new certificate record |
| verifyCertificate() | Retrieves certificate information |
| revokeCertificate() | Revokes an existing certificate |
| certificateStatus() | Checks the certificate status |
| owner() | Returns the contract owner |
| totalCertificates() | Returns the certificate count |

## Functional and Security Testing

The following scenarios were demonstrated on a local blockchain environment.

| Test Case | Observed Result |
|---|---|
| Admin certificate issuance | Successful |
| Valid certificate verification | Successful |
| Certificate revocation | Successful |
| Revoked certificate verification | Revoked status displayed |
| Non-existent certificate | Not Found status displayed |
| Duplicate certificate ID | Transaction rejected |
| Unauthorized certificate issuance | Transaction rejected |
| Unauthorized certificate revocation | Transaction rejected |
| QR code generation | Successful |
| PDF generation | Successful |

These tests demonstrate basic application behavior and access control. They do not constitute a comprehensive smart contract security audit.

## Project Structure

```text
EtherCert-V2/
├── EtherCertV2.sol
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sonawane995/EtherCert-V2.git
cd EtherCert-V2
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the blockchain

- Start a local Ethereum development network.
- Open Remix IDE.
- Compile EtherCertV2.sol.
- Connect Remix to the local Ethereum network.
- Deploy the smart contract.
- Update the contract address and network configuration in script.js as required.

### 4. Run the application

Open the project in Visual Studio Code and launch index.html using the Live Server extension.

Ensure that the local blockchain is running before using the application.

## How It Works

1. The authorized admin connects to the application.
2. The admin enters the certificate ID, student name and course name.
3. The smart contract stores the certificate record.
4. Users enter a certificate ID to verify its status.
5. Valid certificate records can be exported as demo PDFs.
6. The admin can revoke existing certificate records.

## Certificate Status

- Valid: Certificate exists and is active.
- Revoked: Certificate exists but is no longer valid.
- Not Found: Certificate ID does not exist.

## Future Enhancements

- Ethereum public testnet deployment
- Improved wallet integration
- Multi-institution support
- Certificate document hash verification
- Improved error handling
- Automated smart contract testing
- Privacy-preserving certificate records
- Mobile-friendly interface

## Developer

**Tanishq Sonawane**

B.Sc. Blockchain Technology

Academic Field Project

GitHub: https://github.com/sonawane995

## Disclaimer

EtherCert V2 is an educational blockchain prototype developed for academic demonstration purposes.

The generated certificates are demo records and are not official academic qualifications.

The project has been demonstrated on a local blockchain and is not intended for production use without further security and privacy reviews.

---

### EtherCert V2 — Blockchain-Based Certificate Verification

## Project Screenshots

### 1. Homepage

![Homepage](screenshots/homepage.jpg)

### 2. Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.jpg)

### 3. Certificate Issuance

![Issue Certificate](screenshots/issue-certificate.jpg)

### 4. Certificate Verification

![Verification](screenshots/verification.jpg)

### 5. Certificate Revocation

![Revoke Certificate](screenshots/revoke-certificate.jpg)

### 6. QR Code Generation

![QR Code](screenshots/qr-code.jpg)

### 7. PDF Certificate Record

![Certificate PDF](screenshots/certificate-pdf.jpg)
