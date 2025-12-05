// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CrisisSnapshotLedger {
    struct Snapshot {
        string encryptedRisk;
        uint256 timestamp;
        string severity;
        string summary;
        address owner;
    }
    
    mapping(string => Snapshot) public snapshots;
    mapping(address => string[]) public userSnapshots;
    
    event SnapshotCreated(
        string indexed snapshotId,
        address indexed owner,
        uint256 timestamp,
        string severity
    );
    
    function createSnapshot(
        string memory snapshotId,
        string memory encryptedRisk,
        string memory severity,
        string memory summary
    ) public {
        require(bytes(snapshots[snapshotId].encryptedRisk).length == 0, "Snapshot already exists");
        
        snapshots[snapshotId] = Snapshot({
            encryptedRisk: encryptedRisk,
            timestamp: block.timestamp,
            severity: severity,
            summary: summary,
            owner: msg.sender
        });
        
        userSnapshots[msg.sender].push(snapshotId);
        
        emit SnapshotCreated(snapshotId, msg.sender, block.timestamp, severity);
    }
    
    function getSnapshot(string memory snapshotId) public view returns (
        string memory encryptedRisk,
        uint256 timestamp,
        string memory severity,
        string memory summary,
        address owner
    ) {
        Snapshot memory snapshot = snapshots[snapshotId];
        return (
            snapshot.encryptedRisk,
            snapshot.timestamp,
            snapshot.severity,
            snapshot.summary,
            snapshot.owner
        );
    }
    
    function getUserSnapshots(address user) public view returns (string[] memory) {
        return userSnapshots[user];
    }
}
