# EtherCert V2

### Blockchain-Based Academic Certificate Verification System

![Ethereum](https://img.shields.io/badge/Ethereum-Blockchain-blue)
![Solidity](https://img.shields.io/badge/Solidity-Smart%20Contract-black)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-yellow)
![Tests](https://img.shields.io/badge/Test%20Executions-18%2F18%20Passed-brightgreen)
![Restore](https://img.shields.io/badge/Restore%20Tests-2%2F2%20Passed-brightgreen)
![Status](https://img.shields.io/badge/Status-Academic%20Prototype-green)

## Project Overview

EtherCert V2 is a blockchain-based academic certificate
verification system developed as an academic field project.

The system uses Ethereum smart contracts to issue, verify
and revoke academic certificate records.

It demonstrates how blockchain technology can prevent
duplicate certificate IDs and support transparent
certificate verification.

## Key Features

- Blockchain-based certificate issuance
- Public certificate verification on a local network
- Admin dashboard
- Owner-based access control
- Certificate revocation
- Duplicate certificate prevention
- Invalid certificate detection
- QR code generation
- PDF certificate record generation
- Transaction hash display
- Dark-themed user interface
- Automated smart contract deployment
- Persistent blockchain database
- Windows project launcher
- Automated smart contract testing
- Database backup and recovery testing

## Technologies Used

| Technology | Purpose |
|---|---|
| Ethereum | Blockchain technology |
| Solidity | Smart contract development |
| Ethers.js | Blockchain interaction |
| Ganache | Local Ethereum development network |
| HTML5 | Website structure |
| CSS3 | User interface design |
| JavaScript | Application functionality |
| Remix IDE | Initial smart contract development |
| Node.js | Development environment |
| Solc | Smart contract compilation |
| QR Code | Certificate information sharing |
| PDF Generation | Downloadable demo certificate records |
| Git | Version control |
| GitHub | Source code repository |

## System Architecture

```mermaid
flowchart TD
    A[Admin] --> B[Admin Dashboard]
    U[User] --> C[Verification Interface]
    B --> D[Ethers.js]
    C --> D
    D --> E[Local Ganache Ethereum Network]
    E --> F[EtherCert V2 Smart Contract]
    F --> G[Certificate Records]
    E --> J[Persistent Blockchain Database]
    C --> H[QR Code Generation]
    C --> I[PDF Generation]
    J --> K[Database Backup]
```

## Smart Contract Functions

| Function | Description |
|---|---|
| addCertificate() | Issues a new certificate record |
| verifyCertificate() | Retrieves certificate information |
| revokeCertificate() | Revokes an existing certificate |
| certificateStatus() | Checks certificate status |
| owner() | Returns the contract owner |
| totalCertificates() | Returns the certificate count |

## Local Blockchain Configuration

| Configuration | Value |
|---|---|
| Network | Local Ganache |
| RPC URL | http://127.0.0.1:8545 |
| Chain ID | 1337 |
| Solidity Version | 0.8.20 |
| EVM Version | Shanghai |
| Database Directory | ganache-data |
| Restore Testing Port | 8546 |

## Project Structure

```text
EtherCert-V2/
├── EtherCertV2.sol
├── index.html
├── style.css
├── script.js
├── deploy.js
├── Start-EtherCert.bat
├── test.js
├── test-results.txt
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── screenshots/
    ├── homepage.jpg
    ├── admin-dashboard.jpg
    ├── issue-certificate.jpg
    ├── verification.jpg
    ├── revoke-certificate.jpg
    ├── qr-code.jpg
    └── certificate-pdf.jpg
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Windows for the batch launcher
- Web browser

### 1. Clone the repository

```bash
git clone https://github.com/sonawane995/EtherCert-V2.git
cd EtherCert-V2
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the local blockchain

On Windows, run:

```cmd
Start-EtherCert.bat
```

The launcher is designed to start the local Ganache
network and open the EtherCert V2 website.

Alternatively, start Ganache manually:

```bash
npx ganache --database.dbPath ganache-data --wallet.deterministic --wallet.defaultBalance 1000 --server.host 127.0.0.1 --server.port 8545 --chain.chainId 1337
```

Wait until Ganache displays:

```text
RPC Listening on 127.0.0.1:8545
```

### 4. Deploy the smart contract

Open another terminal in the project directory.

```bash
node deploy.js
```

The deployment script compiles the Solidity contract
and deploys it to the local Ganache network.

Copy the contract address displayed after successful
deployment.

Open script.js and replace the existing contractAddress
value with the newly deployed contract address.

### 5. Run the application

Open or refresh index.html in your web browser.

Alternatively, use the Live Server extension in
Visual Studio Code.

Ensure that:

- Ganache is running.
- The RPC URL is correct.
- The smart contract address matches the deployment.
- Only fictional certificate records are used.

### 6. Run automated tests

```bash
node test.js
```

The test script deploys a separate test contract
and checks basic smart contract functionality.

### Important Setup Notes

- A fresh installation requires contract deployment.
- Do not redeploy the contract on every restart.
- Keep the persistent database for future sessions.
- Database backups are not included in the repository.
- The included contract address belongs to a previous
  local deployment and may require replacement.
- The portable launcher requires further testing.

## How It Works

1. The admin connects to the application.
2. The admin enters a certificate ID, student name
   and course name.
3. The smart contract stores the certificate record.
4. Users enter a certificate ID to verify its status.
5. Valid certificate records can be exported as demo PDFs.
6. QR codes can be generated for certificate information.
7. The admin can revoke existing certificate records.
8. The persistent database retains blockchain records
   across normal restarts.

## Certificate Status

| Status | Description |
|---|---|
| Valid | Certificate exists and is active |
| Revoked | Certificate exists but is no longer valid |
| Not Found | Certificate ID does not exist |

## Functional Testing

| Test Case | Observed Result |
|---|---|
| Admin certificate issuance | Successful |
| Valid certificate verification | Successful |
| Certificate revocation | Successful |
| Revoked certificate verification | Revoked status displayed |
| Non-existent certificate | Not Found status displayed |
| Duplicate certificate ID | Rejected |
| Unauthorized revocation | Rejected in simulated call |
| QR code generation | Successful |
| PDF generation | Successful |
| Persistent database restart | Successful |

These tests demonstrate basic application behavior
and access control.

They do not constitute a comprehensive smart contract
security audit.

## Automated Smart Contract Testing

The project includes test.js for automated testing.

### Test Execution Results

| Test Run | Result |
|---|---|
| Test Run 1 | 6/6 Passed |
| Test Run 2 | 6/6 Passed |
| Test Run 3 | 6/6 Passed |
| Total | 18/18 Passed |

Six test cases were executed across three test runs.

Selected negative tests use simulated calls to check
whether the contract rejects invalid operations.

Recorded test results are available in test-results.txt.

## Automated Smart Contract Deployment

The deploy.js script is responsible for:

- Reading the Solidity source code.
- Compiling the smart contract.
- Checking compilation errors.
- Connecting to the local blockchain.
- Checking the chain ID.
- Deploying the smart contract.
- Displaying the deployed contract address.

Deployment command:

```bash
node deploy.js
```

## Automatic Windows Launcher

The Start-EtherCert.bat launcher is designed to:

- Check whether project dependencies are installed.
- Start the local Ganache blockchain.
- Use a persistent blockchain database.
- Open the EtherCert V2 website.
- Support different project directory locations.

The original local launcher was successfully demonstrated.

The revised portable launcher requires further testing.

## Persistent Blockchain Database

EtherCert V2 uses a persistent Ganache database to
retain blockchain state after normal shutdowns.

Previously issued and revoked certificate records
were successfully checked after restarting the
local blockchain.

## Backup and Recovery Testing

The project source code and blockchain database
were backed up separately.

### Backup Results

| Test | Result |
|---|---|
| Source Code Backup | Completed |
| Source Files Listed | 10/10 |
| Blockchain Database Backup | Completed |
| Database Archive Verification | Successful |
| Database Extraction | Successful |
| Restored Blockchain Startup | Successful |

### Certificate Recovery Results

| Certificate ID | Restored Status | Result |
|---|---|---|
| ETH005 | Valid | Passed |
| ETH007 | Revoked | Passed |

**Certificate Restore Test: 2/2 Passed**

The blockchain database was restored in a separate
directory and tested using port 8546.

The original blockchain database was not overwritten
during restore testing.

Database backups are maintained locally and are not
published in this repository.

## GitHub Repository Protection

The .gitignore file is used to exclude selected
local files and directories, including:

- node_modules
- Ganache database directories
- Environment configuration files
- ZIP backups
- Private key files
- Restore testing directories

The .gitignore file is a preventive measure and does
not replace manual security review.

## Security and Limitations

- This project is intended for academic demonstrations.
- Use fictional student information only.
- Local deterministic accounts are for testing only.
- Never use test accounts for real cryptocurrency.
- Private keys and database backups must not be published.
- Local Ganache accounts are not production authentication.
- Blockchain records may expose stored certificate data.
- Dependency security vulnerabilities require further review.
- The launcher uses a basic port check and startup delay.
- Portable launcher testing is pending.
- QR code scanning verification is pending.
- A comprehensive security audit is pending.
- The project is not suitable for production use.

## Future Enhancements

- Public Ethereum testnet research
- Improved wallet integration
- Multi-institution support
- Certificate document hash verification
- Improved error handling
- Expanded automated smart contract testing
- Privacy-preserving certificate records
- Mobile-friendly interface
- Improved QR code verification
- Automated contract address configuration
- Improved launcher reliability
- Dependency security improvements
- Comprehensive smart contract security review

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

## Project Status

| Module | Status |
|---|---|
| Smart Contract Development | Completed |
| Website Development | Completed |
| Certificate Issuance | Tested |
| Certificate Verification | Tested |
| Certificate Revocation | Tested |
| Automated Testing | 18/18 Executions Passed |
| Persistent Blockchain Database | Tested |
| Original Windows Launcher | Tested |
| Portable Windows Launcher | Testing Pending |
| Source Code Backup | Completed |
| Blockchain Database Backup | Completed |
| Certificate Recovery Testing | 2/2 Passed |
| QR Code Generation | Tested |
| QR Code Scanning | Testing Pending |
| PDF Generation | Tested |
| Comprehensive Security Audit | Pending |

## Developer

**TANISHQ BHASKAR SONAWANE**

S.Y. B.Sc. Blockchain Technology

Semester III

Roll No: 108

Division: B

Savitribai Phule Pune University

Academic Year: 2026-2027

Individual Academic Field Project

GitHub: https://github.com/sonawane995

## Disclaimer

EtherCert V2 is an educational blockchain prototype
developed for academic demonstration purposes.

The generated certificates are demo records and are
not official academic qualifications.

The project has been demonstrated on a local blockchain
and is not intended for production use without further
security and privacy reviews.

---

### EtherCert V2

Blockchain-Based Academic Certificate Verification System

## Portable Installation Testing

Test Date: 13 December 2026

- Dependency Installation: Passed
- Portable Launcher: Passed
- Smart Contract Deployment: Passed
- Admin Connection: Passed
- Certificate Issuance (PORT001): Passed
- Certificate Verification: Passed
- Mobile QR Code Scanning: Passed
- Certificate PDF Download: Passed
- Certificate Revocation: Passed
- Revoked Certificate Verification: Passed
- Original Database Recovery: Passed

## Security Audit and Limitations

The npm dependency audit reported 40 vulnerabilities:

- Critical: 6
- High: 23
- Moderate: 9
- Low: 2

These dependency vulnerabilities remain unresolved.

Forced dependency updates were avoided because
they could introduce breaking changes.

Additional limitations:

- Local Ganache blockchain only.
- Public deterministic test accounts.
- No real cryptocurrency or student data.
- QR codes contain certificate IDs, not live
  blockchain verification links.
- Full security audit has not been completed.
- Not suitable for production deployment.

EtherCert V2 is intended exclusively for academic
demonstration and educational purposes.Developed for Academic and Educational Purposes.