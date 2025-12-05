import { CrisisLog, SimulationResult, Anomaly, StressSpike, SleepDisruption, PatternBreak } from '@/types';
import { calculateBaselineStress } from './analyzer';

export function simulateWeek(logs: CrisisLog[]): SimulationResult {
  const anomalies: Anomaly[] = [];
  const stressSpikes: StressSpike[] = [];
  const sleepDisruptions: SleepDisruption[] = [];
  const patternBreaks: PatternBreak[] = [];

  if (logs.length < 7) {
    return { anomalies, stressSpikes, sleepDisruptions, patternBreaks };
  }

  const recentLogs = logs.slice(-7);
  const avgMood = recentLogs.reduce((sum, log) => sum + log.mood, 0) / recentLogs.length;
  const avgSleep = recentLogs.reduce((sum, log) => sum + log.sleepHours, 0) / recentLogs.length;
  const avgWork = recentLogs.reduce((sum, log) => sum + log.workHours, 0) / recentLogs.length;

  recentLogs.forEach((log, index) => {
    const stress = calculateBaselineStress(log);

    if (log.mood < avgMood - 3) {
      anomalies.push({
        day: index,
        type: 'mood_drop',
        severity: avgMood - log.mood,
        description: `Significant mood drop detected (${log.mood}/10)`,
      });
    }

    if (stress > 70) {
      stressSpikes.push({
        day: index,
        intensity: stress,
        trigger: identifyTrigger(log),
      });
    }

    if (log.sleepHours < avgSleep - 2) {
      sleepDisruptions.push({
        day: index,
        hoursLost: avgSleep - log.sleepHours,
        impact: (avgSleep - log.sleepHours) * 10,
      });
    }

    if (log.workHours > avgWork + 3) {
      patternBreaks.push({
        day: index,
        pattern: 'work_hours',
        deviation: log.workHours - avgWork,
      });
    }

    if (log.socialActivity < 2 && avgMood > 5) {
      patternBreaks.push({
        day: index,
        pattern: 'social_withdrawal',
        deviation: 2 - log.socialActivity,
      });
    }
  });

  return { anomalies, stressSpikes, sleepDisruptions, patternBreaks };
}

export function simulateAnomaly(): Anomaly {
  const types = ['mood_drop', 'anxiety_spike', 'sleep_crash', 'work_overload', 'social_isolation'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  return {
    day: Math.floor(Math.random() * 7),
    type,
    severity: Math.random() * 10,
    description: generateAnomalyDescription(type),
  };
}

function identifyTrigger(log: CrisisLog): string {
  if (log.workHours > 10) return 'Excessive work hours';
  if (log.sleepHours < 5) return 'Sleep deprivation';
  if (log.anxietyScore >= 8) return 'High anxiety';
  if (log.socialActivity <= 2) return 'Social isolation';
  if (log.mood <= 3) return 'Low mood';
  return 'Multiple factors';
}

function generateAnomalyDescription(type: string): string {
  const descriptions: Record<string, string> = {
    mood_drop: 'Unexpected mood decline',
    anxiety_spike: 'Sudden anxiety increase',
    sleep_crash: 'Severe sleep disruption',
    work_overload: 'Work hours exceeded threshold',
    social_isolation: 'Social activity below baseline',
  };
  return descriptions[type] || 'Anomaly detected';
}
