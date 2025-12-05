import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Snapshot } from '@/models/Snapshot';

export async function GET() {
  try {
    await connectToDatabase();
    
    const snapshots = await Snapshot.find({})
      .sort({ timestamp: -1 })
      .limit(50)
      .lean();
    
    return NextResponse.json({
      success: true,
      snapshots,
      count: snapshots.length,
    });
  } catch (error) {
    console.error('Failed to fetch snapshots:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snapshots' },
      { status: 500 }
    );
  }
}
