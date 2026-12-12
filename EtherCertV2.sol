
 // SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EtherCertV2 {

    address public owner;
    uint256 public totalCertificates;

    struct Certificate {
        string studentName;
        string courseName;
        bool isValid;
        bool exists;
    }

    mapping(string => Certificate) private certificates;

    event CertificateAdded(string certificateID);
    event CertificateRevoked(string certificateID);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only admin allowed");
        _;
    }

    // Issue New Certificate

    function addCertificate(
        string memory _id,
        string memory _name,
        string memory _course
    ) public onlyOwner {

        require(bytes(_id).length > 0, "Empty ID");
        require(bytes(_name).length > 0, "Empty name");
        require(bytes(_course).length > 0, "Empty course");

        require(
            !certificates[_id].exists,
            "Certificate ID already exists"
        );

        certificates[_id] = Certificate(
            _name,
            _course,
            true,
            true
        );

        totalCertificates++;

        emit CertificateAdded(_id);
    }

    // Verify Certificate

    function verifyCertificate(
        string memory _id
    ) public view returns (
        string memory,
        string memory,
        bool
    ) {

        Certificate memory cert = certificates[_id];

        return (
            cert.studentName,
            cert.courseName,
            cert.isValid
        );
    }

    // Revoke Certificate

    function revokeCertificate(
        string memory _id
    ) public onlyOwner {

        require(
            certificates[_id].exists,
            "Certificate does not exist"
        );

        require(
            certificates[_id].isValid,
            "Certificate already revoked"
        );

        certificates[_id].isValid = false;

        emit CertificateRevoked(_id);
    }

    // Check Certificate Status

    function certificateStatus(
        string memory _id
    ) public view returns (string memory) {

        if (!certificates[_id].exists) {
            return "Not Found";
        }

        if (!certificates[_id].isValid) {
            return "Revoked";
        }

        return "Valid";
    }
}
