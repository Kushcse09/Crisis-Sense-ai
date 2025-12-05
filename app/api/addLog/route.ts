import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { CrisisLog } from '@/models/CrisisLog';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const { mood, sleepHours, workHours, anxietyScore, socialActivity, notes } = body;
    
    if (!mood || !sleepHours || !workHours || !anxietyScore || !socialActivity) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const logData = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      odId: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      mood,
      sleepHours,
      workHours,
      anxietyScore,
      socialActivity,
      notes: notes || '',
    };

    // Try MongoDB, fall back to just returning the data
    const db = await connectToDatabase();
    
    if (db) {
      const log = await CrisisLog.create(logData);
      return NextResponse.json({ success: true, log, storage: 'mongodb' });
    }
    
    // No MongoDB - return data for client-side storage
    return NextResponse.json({ success: true, log: logData, storage: 'local' });
  } catch (error) {
    console.error('Failed to add log:', error);
    return NextResponse.json(
      { error: 'Failed to add log' },
      { status: 500 }
    );
  }
}
