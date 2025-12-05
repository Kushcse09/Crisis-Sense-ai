import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { CrisisLog } from '@/models/CrisisLog';

export async function GET() {
  try {
    const db = await connectToDatabase();
    
    if (db) {
      const logs = await CrisisLog.find({})
        .sort({ timestamp: -1 })
        .limit(30)
        .lean();
      
      return NextResponse.json({ 
        success: true, 
        logs,
        count: logs.length,
        storage: 'mongodb'
      });
    }
    
    // No MongoDB - return empty (client uses localStorage)
    return NextResponse.json({ 
      success: true, 
      logs: [],
      count: 0,
      storage: 'local',
      message: 'Using localStorage - fetch from client'
    });
  } catch (error) {
    console.error('Failed to get logs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch logs' },
      { status: 500 }
    );
  }
}
