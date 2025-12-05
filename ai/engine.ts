import { CrisisLog, CrisisPrediction, DailyInsight } from '@/types';
import { predictCrisis } from './crisisPredictor';
import { simulateWeek } from './simulation';
import { detectTrend } from './analyzer';

export function getDailyPrediction(logs: CrisisLog[]): CrisisPrediction {
  return predictCrisis(logs);
}

export function getWeeklyForecast(logs: CrisisLog[]): number[] {
  const prediction = predictCrisis(logs);
  return prediction.forecast;
}

export function getInsights(logs: CrisisLog[]): DailyInsight[] {
  if (logs.length === 0) return [];

  const recentLogs = logs.slice(-7);
  const insights: DailyInsight[] = [];

  recentLogs.forEach((log) => {
    const prediction = predictCrisis([log]);
    const trend = detectTrend(logs.slice(0, logs.indexOf(log) + 1));
    
    insights.push({
      date: log.timestamp,
      riskScore: prediction.crisisRisk,
      trend,
      keyFactors: prediction.recommendedActions.slice(0, 3),
      recommendation: prediction.explanation,
    });
  });

  return insights;
}

export function analyzePatterns(logs: CrisisLog[]) {
  const simulation = simulateWeek(logs);
  const prediction = predictCrisis(logs);
  
  return {
    prediction,
    simulation,
    insights: getInsights(logs),
  };
}
