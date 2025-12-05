import { NextResponse } from 'next/server';
import { predictCrisis } from '@/ai/crisisPredictor';
import { CrisisLog } from '@/types';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    const { mood, sleep, workHours, anxiety, socialActivity, reflection } = data;
    
    // Create crisis log entry
    const log: CrisisLog = {
      id: Date.now().toString(),
      timestamp: new Date(),
      mood: mood,
      sleepHours: sleep,
      workHours: workHours,
      anxietyScore: anxiety,
      socialActivity: socialActivity,
      notes: reflection || '',
    };
    
    // Generate prediction
    const prediction = predictCrisis([log]);
    
    return NextResponse.json({
      success: true,
      data: {
        moodScore: Math.round((mood / 10) * 100),
        stressLevel: prediction.crisisRisk,
        burnoutRisk: prediction.crisisRisk,
        severity: prediction.severity,
        forecast: prediction.forecast,
        tips: prediction.recommendedActions,
        confidence: prediction.confidence,
        explanation: prediction.explanation,
      },
    });
  } catch (error) {
    console.error('Prediction error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate prediction' },
      { status: 500 }
    );
  }
}
