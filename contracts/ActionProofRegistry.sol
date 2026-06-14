// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @notice Minimal draft registry for future Pharos anchoring.
/// @dev This contract stores hashes only. Do not submit raw user data.
contract ActionProofRegistry {
    struct ProofRecord {
        address submitter;
        bytes32 actionHash;
        bytes32 evidenceHash;
        string label;
        uint256 timestamp;
    }

    mapping(bytes32 => ProofRecord) public records;

    event ActionProofAnchored(
        bytes32 indexed proofId,
        address indexed submitter,
        bytes32 actionHash,
        bytes32 evidenceHash,
        string label
    );

    function anchorProof(
        bytes32 proofId,
        bytes32 actionHash,
        bytes32 evidenceHash,
        string calldata label
    ) external {
        require(proofId != bytes32(0), "proofId required");
        require(records[proofId].timestamp == 0, "proof already exists");

        records[proofId] = ProofRecord(msg.sender, actionHash, evidenceHash, label, block.timestamp);
        emit ActionProofAnchored(proofId, msg.sender, actionHash, evidenceHash, label);
    }

    function exists(bytes32 proofId) external view returns (bool) {
        return records[proofId].timestamp != 0;
    }
}
