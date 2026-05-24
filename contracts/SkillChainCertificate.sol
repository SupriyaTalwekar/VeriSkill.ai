// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SkillChainCertificate
 * @dev Registry contract to log and verify professional certificates and credentials.
 * Utilizes SHA-256 hashes for data confidentiality and tamper-proofing.
 */
contract SkillChainCertificate {
    
    address public owner;
    
    struct Certificate {
        string name;
        string issuer;
        string recipient;
        uint256 issueDate;
        bool isRevoked;
        uint256 blockNumber;
        uint256 timestamp;
    }

    // Mapping from SHA-256 file hash to Certificate struct details
    mapping(bytes32 => Certificate) private certificates;
    
    // Mapping to check if a hash has been registered
    mapping(bytes32 => bool) private registeredHashes;

    // Events to log ledger updates
    event CertificateRegistered(
        bytes32 indexed certHash, 
        string name, 
        string issuer, 
        address indexed registeredBy
    );
    
    event CertificateRevoked(
        bytes32 indexed certHash, 
        address indexed revokedBy
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only the platform governance wallet can call this.");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Registers a new certificate hash on the blockchain.
     * @param _certHash SHA-256 hash computed from the certificate document.
     * @param _name Title of the certificate/course.
     * @param _issuer Issuing academy or university name.
     * @param _recipient Recipient developer name.
     * @param _issueDate Date of certification issue (Unix timestamp format).
     */
    function registerCertificate(
        bytes32 _certHash,
        string memory _name,
        string memory _issuer,
        string memory _recipient,
        uint256 _issueDate
    ) external onlyOwner {
        require(!registeredHashes[_certHash], "Certificate hash has already been registered.");
        
        certificates[_certHash] = Certificate({
            name: _name,
            issuer: _issuer,
            recipient: _recipient,
            issueDate: _issueDate,
            isRevoked: false,
            blockNumber: block.number,
            timestamp: block.timestamp
        });

        registeredHashes[_certHash] = true;

        emit CertificateRegistered(_certHash, _name, _issuer, msg.sender);
    }

    /**
     * @dev Revokes a certificate, marking it invalid.
     * @param _certHash SHA-256 hash of the target credential.
     */
    function revokeCertificate(bytes32 _certHash) external onlyOwner {
        require(registeredHashes[_certHash], "Certificate hash not found.");
        require(!certificates[_certHash].isRevoked, "Certificate is already revoked.");

        certificates[_certHash].isRevoked = true;

        emit CertificateRevoked(_certHash, msg.sender);
    }

    /**
     * @dev Verifies and returns certificate metadata details associated with a hash.
     * @param _certHash The query hash.
     */
    function getCertificate(bytes32 _certHash) 
        external 
        view 
        returns (
            string memory name,
            string memory issuer,
            string memory recipient,
            uint256 issueDate,
            bool isValid,
            uint256 blockNo,
            uint256 timeMined
        ) 
    {
        require(registeredHashes[_certHash], "Hash is not registered on-chain.");
        Certificate memory cert = certificates[_certHash];
        return (
            cert.name,
            cert.issuer,
            cert.recipient,
            cert.issueDate,
            !cert.isRevoked,
            cert.blockNumber,
            cert.timestamp
        );
    }

    /**
     * @dev Quick lookup verification status check.
     */
    function verifyHash(bytes32 _certHash) external view returns (bool) {
        return (registeredHashes[_certHash] && !certificates[_certHash].isRevoked);
    }
}
