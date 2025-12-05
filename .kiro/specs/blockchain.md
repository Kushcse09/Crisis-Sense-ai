# Blockchain Crisis Snapshot Ledger Specification

## Purpose
The Blockchain Crisis Snapshot Ledger provides immutable, timestamped records of crisis predictions. It encrypts sensitive risk data and stores snapshots on-chain (or mock ledger) for verification and historical tracking.

## Models

### BlockchainSnapshot
```typescript
{
  success: boolean;
  snapshotId: string; // Unique identifier
  txHash?: string; // Blockchain transaction hash
  mock?: boolean; // True if using mock ledger
  timestamp: Date;
  encryptedRisk: string; // Base64 encoded risk
  severity: 'low' | 'medium' | 'high';
  summary: string; // Brief explanation
}
```

### Solidity Contract: CrisisSnapshotLedger
```solidity
struct Snapshot {
  string encryptedRisk;
  uint256 timestamp;
  string severity;
  string summary;
  address owner;
}
```

## Algorithms

### Snapshot ID Generation
```
snapshotId = 'snapshot_' + timestamp + '_' + random(9)
```

### Risk Encryption
```
encryptedRisk = base64(riskValue.toString())
```
Note: Production should use proper encryption (AES-256, RSA)

### Mock Minting
Simulates blockchain transaction with:
- 500ms delay
- Random transaction hash
- Success confirmation

## Flows

### Minting Flow
1. User triggers snapshot from dashboard
2. Extract current prediction data
3. Generate unique snapshot ID
4. Encrypt risk value
5. Attempt blockchain mint:
   - If available: Call smart contract
   - If unavailable: Use mock mint
6. Store snapshot locally
7. Return confirmation with tx hash

### Retrieval Flow
1. Load snapshots from localStorage
2. Sort by timestamp (newest first)
3. Display in timeline format
4. Show blockchain vs mock indicator

## API Schema

### mintSnapshot(crisisRisk, severity, summary): Promise<BlockchainSnapshot>
Main minting function that handles both real and mock blockchain.

### Smart Contract Functions
```solidity
createSnapshot(snapshotId, encryptedRisk, severity, summary)
getSnapshot(snapshotId): Snapshot
getUserSnapshots(address): string[]
```

### API Route: POST /api/mintSnapshot
```typescript
Request: {
  crisisRisk: number,
  severity: string,
  summary: string
}

Response: {
  success: boolean,
  snapshot: BlockchainSnapshot
}
```

## Error Cases

### Blockchain Unavailable
- Fallback: Use mock mint
- User notification: "Using mock ledger"

### Duplicate Snapshot ID
- Handling: Regenerate ID with new random component

### Invalid Data
- Missing fields: Return 400 error
- Out of range values: Clamp to valid range

## Test Cases

### Test 1: Successful Mock Mint
```typescript
Input: { crisisRisk: 75, severity: 'high', summary: 'High stress detected' }
Expected: success: true, mock: true, txHash present
```

### Test 2: Snapshot ID Uniqueness
```typescript
Input: Mint 100 snapshots
Expected: All snapshotIds unique
```

### Test 3: Encryption Reversibility
```typescript
Input: crisisRisk = 85
Process: Encrypt then decrypt
Expected: Recovered value = 85
```

### Test 4: Timeline Ordering
```typescript
Input: 5 snapshots at different times
Expected: Displayed newest to oldest
```

## Architecture Diagram

```
┌─────────────────┐
│  Dashboard      │
│  "Mint Snapshot"│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  mintSnapshot() │
│  - Generate ID  │
│  - Encrypt Risk │
└────────┬────────┘
         │
         ▼
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐ ┌────────┐
│Blockchain│ │  Mock  │
│Contract│ │ Ledger │
└────┬───┘ └───┬────┘
     │         │
     └────┬────┘
          │
          ▼
┌─────────────────┐
│  localStorage   │
│  Save Snapshot  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  History Page   │
│  Timeline View  │
└─────────────────┘
```

## Security Considerations
- Encrypt sensitive data before storage
- Use proper key management in production
- Implement access controls
- Validate all inputs
- Rate limit minting operations
- Consider GDPR compliance for health data

## Future Enhancements
- Real blockchain integration (Ethereum, Polygon)
- IPFS for decentralized storage
- Zero-knowledge proofs for privacy
- Multi-signature verification
- Cross-chain compatibility
