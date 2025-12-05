import { CrisisLog } from '@/types';

const MOOD_WEIGHT = 0.25;
const SLEEP_WEIGHT = 0.20;
const WORK_WEIGHT = 0.15;
const ANXIETY_WEIGHT = 0.30;
const SOCIAL_WEIGHT = 0.10;

export function calculateBaselineStress(log: CrisisLog): number {
  const moodScore = (10 - log.mood) * 10;
  const sleepScore = log.sleepHours < 6 ? (6 - log.sleepHours) * 15 : 0;
  const workScore = log.workHours > 8 ? (log.workHours - 8) * 5 : 0;
  const anxietyScore = log.anxietyScore * 10;
  const socialScore = (10 - log.socialActivity) * 5;

  return (
    moodScore * MOOD_WEIGHT +
    sleepScore * SLEEP_WEIGHT +
    workScore * WORK_WEIGHT +
    anxietyScore * ANXIETY_WEIGHT +
    socialScore * SOCIAL_WEIGHT
  );
}

export function detectTrend(logs: CrisisLog[]): 'improving' | 'stable' | 'declining' {
  if (logs.length < 3) return 'stable';

  const recentLogs = logs.slice(-7);
  const stressScores = recentLogs.map(calculateBaselineStress);
  
  const firstHalf = stressScores.slice(0, Math.floor(stressScores.length / 2));
  const secondHalf = stressScores.slice(Math.floor(stressScores.length / 2));
  
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  
  const diff = secondAvg - firstAvg;
  
  if (diff > 10) return 'declining';
  if (diff < -10) return 'improving';
  return 'stable';
}

export function identifyKeyFactors(log: CrisisLog): string[] {
  const factors: string[] = [];
  
  if (log.mood <= 3) factors.push('Very low mood');
  if (log.sleepHours < 5) factors.push('Severe sleep deprivation');
  if (log.workHours > 10) factors.push('Excessive work hours');
  if (log.anxietyScore >= 8) factors.push('High anxiety levels');
  if (log.socialActivity <= 2) factors.push('Social isolation');
  
  return factors;
}

export function calculateVariability(logs: CrisisLog[]): number {
  if (logs.length < 2) return 0;
  
  const stressScores = logs.map(calculateBaselineStress);
  const mean = stressScores.reduce((a, b) => a + b, 0) / stressScores.length;
  const variance = stressScores.reduce((sum, score) => sum + Math.pow(score - mean, 2), 0) / stressScores.length;
  
  return Math.sqrt(variance);
}
