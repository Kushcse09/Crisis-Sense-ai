import { BlockchainSnapshot, SeverityLevel } from '@/types';
import { createHash } from 'crypto';

interface SnapshotMetadata {
  timestamp: string;
  riskScore: number;
  riskCategory: SeverityLevel;
  changesSinceLast: string;
  uuid: string;
  pseudoTxHash: string;
}

export async function mintSnapshot(
  crisisRisk: number,
  severity: SeverityLevel,
  summary: string,
  previousRisk?: number
): Promise<BlockchainSnapshot> {
  const uuid = generateUUID();
  const snapshotId = `snapshot_${Date.now()}_${uuid}`;
  const encryptedRisk = encryptRisk(crisisRisk);
  const changesSinceLast = previousRisk 
    ? `${crisisRisk > previousRisk ? '+' : ''}${(crisisRisk - previousRisk).toFixed(1)}%`
    : 'N/A';
  
  const metadata: SnapshotMetadata = {
    timestamp: new Date().toISOString(),
    riskScore: crisisRisk,
    riskCategory: severity,
    changesSinceLast,
    uuid,
    pseudoTxHash: generateDeterministicHash(snapshotId, crisisRisk, severity),
  };
  
  try {
    const result = await mockBlockchainMint(snapshotId, encryptedRisk, severity, summary, metadata);
    return result;
  } catch (error) {
    console.error('Blockchain mint failed, using mock:', error);
    return mockMint(snapshotId, encryptedRisk, severity, summary, metadata);
  }
}

/**
 * Generate a UUID v4
 */
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generate deterministic hash for mock blockchain
 */
function generateDeterministicHash(snapshotId: string, risk: number, severity: SeverityLevel): string {
  const data = `${snapshotId}-${risk}-${severity}-kiroween2024`;
  const hash = createHash('sha256').update(data).digest('hex');
  return `0x${hash}`;
}

function encryptRisk(risk: number): string {
  // Simple base64 encoding (in production, use proper encryption)
  const data = JSON.stringify({
    risk,
    salt: Math.random().toString(36),
    timestamp: Date.now(),
  });
  return Buffer.from(data).toString('base64');
}

async function mockBlockchainMint(
  snapshotId: string,
  encryptedRisk: string,
  severity: SeverityLevel,
  summary: string,
  metadata: SnapshotMetadata
): Promise<BlockchainSnapshot> {
  // Simulate blockchain transaction delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    success: true,
    snapshotId,
    txHash: metadata.pseudoTxHash,
    mock: true,
    timestamp: new Date(),
    encryptedRisk,
    severity,
    summary,
    metadata,
  };
}

function mockMint(
  snapshotId: string,
  encryptedRisk: string,
  severity: SeverityLevel,
  summary: string,
  metadata: SnapshotMetadata
): BlockchainSnapshot {
  return {
    success: true,
    snapshotId,
    mock: true,
    timestamp: new Date(),
    encryptedRisk,
    severity,
    summary,
    metadata,
  };
}
