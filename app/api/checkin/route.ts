import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { CrisisLog } from '@/models/CrisisLog';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    const logData = {
      odId: `checkin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      mood: data.mood || 5,
      sleepHours: data.sleep || 7,
      workHours: data.work || 8,
      anxietyScore: data.anxiety || 5,
      socialActivity: data.social || 5,
      notes: data.notes || '',
    };

    const db = await connectToDatabase();
    
    if (db) {
      const log = await CrisisLog.create(logData);
      return NextResponse.json({
        success: true,
        message: 'Check-in saved to database',
        data: log,
        storage: 'mongodb'
      });
    }
    
    // No MongoDB - return data for client-side storage
    return NextResponse.json({
      success: true,
      message: 'Check-in ready for local storage',
      data: { id: logData.odId, ...logData },
      storage: 'local'
    });
  } catch (error) {
    console.error('Check-in error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save check-in' },
      { status: 500 }
    );
  }
}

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
        data: logs,
        count: logs.length,
        storage: 'mongodb'
      });
    }
    
    // No MongoDB
    return NextResponse.json({
      success: true,
      data: [],
      storage: 'local',
      message: 'Using localStorage'
    });
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch check-ins' },
      { status: 500 }
    );
  }
}
