import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Snapshot } from '@/models/Snapshot';
import { mintSnapshot } from '@/blockchain/mintSnapshot';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { crisisRisk, severity, summary } = body;
    
    if (crisisRisk === undefined || !severity || !summary) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate blockchain snapshot
    const blockchainSnapshot = await mintSnapshot(crisisRisk, severity, summary);
    
    // Save to MongoDB
    await connectToDatabase();
    
    const snapshot = await Snapshot.create({
      odId: blockchainSnapshot.snapshotId,
      timestamp: new Date(blockchainSnapshot.timestamp),
      crisisRisk: blockchainSnapshot.metadata?.riskScore || crisisRisk,
      severity: blockchainSnapshot.severity,
      explanation: blockchainSnapshot.summary,
      hash: blockchainSnapshot.txHash || blockchainSnapshot.metadata?.pseudoTxHash || '',
      encryptedData: blockchainSnapshot.encryptedRisk,
      mock: blockchainSnapshot.mock || true,
    });
    
    return NextResponse.json({ success: true, snapshot });
  } catch (error) {
    console.error('Failed to mint snapshot:', error);
    return NextResponse.json(
      { error: 'Failed to mint snapshot' },
      { status: 500 }
    );
  }
}
