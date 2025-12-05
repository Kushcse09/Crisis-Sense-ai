import { CrisisLog, CrisisPrediction, SeverityLevel } from '@/types';
import { calculateBaselineStress, detectTrend, identifyKeyFactors, calculateVariability } from './analyzer';

const CRISIS_THRESHOLD_LOW = 30;
const CRISIS_THRESHOLD_MEDIUM = 60;
const CRISIS_THRESHOLD_HIGH = 80;

// Context-aware multipliers for combined risk factors
const RISK_MULTIPLIERS = {
  sleepDeprivationAndOverwork: 1.3,
  isolationAndAnxiety: 1.25,
  tripleRisk: 1.5, // sleep + isolation + overwork
};

export function predictCrisis(logs: CrisisLog[], triggerEvents?: string[]): CrisisPrediction {
  if (logs.length === 0) {
    return {
      crisisRisk: 0,
      severity: 'low',
      forecast: Array(7).fill(0),
      explanation: 'No data available for prediction',
      recommendedActions: ['Start logging daily check-ins'],
      confidence: 0,
    };
  }

  const recentLogs = logs.slice(-14);
  const latestLog = recentLogs[recentLogs.length - 1];
  const currentStress = calculateBaselineStress(latestLog);
  const trend = detectTrend(recentLogs);
  const variability = calculateVariability(recentLogs);
  
  let crisisRisk = currentStress;
  
  // Apply context-aware heuristics
  const contextMultiplier = calculateContextMultiplier(latestLog);
  crisisRisk *= contextMultiplier;
  
  // Trend modifiers
  if (trend === 'declining') crisisRisk += 15;
  if (trend === 'improving') crisisRisk -= 10;
  
  // Variability impact
  crisisRisk += variability * 0.3;
  
  // Trigger events impact
  if (triggerEvents && triggerEvents.length > 0) {
    crisisRisk += triggerEvents.length * 5;
  }
  
  crisisRisk = Math.max(0, Math.min(100, crisisRisk));
  
  const severity = getSeverity(crisisRisk);
  const forecast = generateForecastWithSmoothing(recentLogs, crisisRisk, trend);
  const explanation = generateExplanation(crisisRisk, trend, latestLog, triggerEvents);
  const recommendedActions = generateRecommendations(severity, latestLog);
  const confidence = calculateConfidence(recentLogs.length, variability);
  const factors = explainFactors(latestLog, contextMultiplier);
  
  return {
    crisisRisk,
    severity,
    forecast,
    explanation,
    recommendedActions,
    confidence,
    factors,
  };
}

/**
 * Calculate context-aware multiplier based on combined risk factors
 */
function calculateContextMultiplier(log: CrisisLog): number {
  let multiplier = 1.0;
  
  const poorSleep = log.sleepHours < 6;
  const overwork = log.workHours > 10;
  const isolated = log.socialActivity <= 2;
  const highAnxiety = log.anxietyScore >= 7;
  
  // Triple risk: sleep deprivation + isolation + overwork
  if (poorSleep && isolated && overwork) {
    multiplier *= RISK_MULTIPLIERS.tripleRisk;
  }
  // Sleep deprivation + overwork
  else if (poorSleep && overwork) {
    multiplier *= RISK_MULTIPLIERS.sleepDeprivationAndOverwork;
  }
  // Isolation + high anxiety
  else if (isolated && highAnxiety) {
    multiplier *= RISK_MULTIPLIERS.isolationAndAnxiety;
  }
  
  return multiplier;
}

/**
 * Generate structured factor explanations
 */
function explainFactors(log: CrisisLog, contextMultiplier: number): Array<{
  factor: string;
  weight: number;
  impact: 'high' | 'medium' | 'low';
  whyItMatters: string;
}> {
  const factors = [];
  
  if (log.mood <= 4) {
    factors.push({
      factor: 'Low Mood',
      weight: 0.25,
      impact: 'high' as const,
      whyItMatters: 'Persistent low mood is a key indicator of emotional distress and potential crisis.',
    });
  }
  
  if (log.sleepHours < 6) {
    factors.push({
      factor: 'Sleep Deprivation',
      weight: 0.20,
      impact: 'high' as const,
      whyItMatters: 'Inadequate sleep impairs emotional regulation and increases stress vulnerability.',
    });
  }
  
  if (log.workHours > 10) {
    factors.push({
      factor: 'Overwork',
      weight: 0.15,
      impact: 'medium' as const,
      whyItMatters: 'Excessive work hours lead to burnout and reduce time for recovery activities.',
    });
  }
  
  if (log.anxietyScore >= 7) {
    factors.push({
      factor: 'High Anxiety',
      weight: 0.30,
      impact: 'high' as const,
      whyItMatters: 'Elevated anxiety levels indicate heightened stress response and crisis risk.',
    });
  }
  
  if (log.socialActivity <= 2) {
    factors.push({
      factor: 'Social Isolation',
      weight: 0.10,
      impact: 'medium' as const,
      whyItMatters: 'Lack of social connection removes crucial emotional support systems.',
    });
  }
  
  if (contextMultiplier > 1.2) {
    factors.push({
      factor: 'Combined Risk Pattern',
      weight: contextMultiplier - 1.0,
      impact: 'high' as const,
      whyItMatters: 'Multiple risk factors are compounding, significantly increasing crisis probability.',
    });
  }
  
  return factors;
}

function getSeverity(risk: number): SeverityLevel {
  if (risk >= CRISIS_THRESHOLD_HIGH) return 'high';
  if (risk >= CRISIS_THRESHOLD_MEDIUM) return 'medium';
  return 'low';
}

/**
 * Generate 7-day forecast using weighted exponential smoothing
 */
function generateForecastWithSmoothing(
  logs: CrisisLog[], 
  currentRisk: number, 
  trend: 'improving' | 'stable' | 'declining'
): number[] {
  const forecast: number[] = [currentRisk];
  const alpha = 0.3; // Smoothing factor
  
  let trendModifier = 0;
  if (trend === 'declining') trendModifier = 2;
  if (trend === 'improving') trendModifier = -2;
  
  // Calculate historical average for smoothing
  const historicalAvg = logs.length > 0
    ? logs.slice(-7).reduce((sum, log) => sum + calculateBaselineStress(log), 0) / Math.min(logs.length, 7)
    : currentRisk;
  
  for (let i = 1; i < 7; i++) {
    // Weighted exponential smoothing with trend and noise
    const noise = (Math.random() - 0.5) * 4;
    const trendComponent = trendModifier * (1 + i * 0.1); // Trend strengthens over time
    const smoothedValue = alpha * forecast[i - 1] + (1 - alpha) * historicalAvg;
    const nextValue = smoothedValue + trendComponent + noise;
    
    forecast.push(Math.max(0, Math.min(100, nextValue)));
  }
  
  return forecast;
}

function generateExplanation(
  risk: number, 
  trend: 'improving' | 'stable' | 'declining', 
  latestLog: CrisisLog,
  triggerEvents?: string[]
): string {
  const factors = identifyKeyFactors(latestLog);
  const trendText = trend === 'declining' ? 'worsening' : trend === 'improving' ? 'improving' : 'stable';
  const triggerText = triggerEvents && triggerEvents.length > 0 
    ? ` Recent trigger events (${triggerEvents.join(', ')}) are contributing to elevated risk.`
    : '';
  
  if (risk >= CRISIS_THRESHOLD_HIGH) {
    return `[ALERT] High crisis risk detected (${risk.toFixed(0)}%). Your stress indicators are ${trendText}. Key concerns: ${factors.join(', ') || 'Multiple factors'}.${triggerText} Immediate intervention recommended.`;
  }
  
  if (risk >= CRISIS_THRESHOLD_MEDIUM) {
    return `[WARNING] Moderate crisis risk (${risk.toFixed(0)}%). Trend is ${trendText}. Factors to address: ${factors.join(', ') || 'Several indicators'}.${triggerText} Consider preventive measures.`;
  }
  
  return `[OK] Low crisis risk (${risk.toFixed(0)}%). Your wellbeing appears ${trendText}. ${factors.length > 0 ? `Monitor: ${factors.join(', ')}` : 'Continue current practices'}.${triggerText}`;
}

function generateRecommendations(severity: SeverityLevel, log: CrisisLog): string[] {
  const recommendations: string[] = [];
  
  if (severity === 'high') {
    recommendations.push('Seek professional support immediately');
    recommendations.push('Contact crisis helpline or therapist');
    recommendations.push('Inform trusted friend or family member');
  }
  
  if (log.sleepHours < 6) {
    recommendations.push('Prioritize 7-8 hours of sleep tonight');
  }
  
  if (log.workHours > 10) {
    recommendations.push('Set boundaries on work hours');
  }
  
  if (log.anxietyScore >= 7) {
    recommendations.push('Practice breathing exercises or meditation');
  }
  
  if (log.socialActivity <= 3) {
    recommendations.push('Schedule time with supportive people');
  }
  
  if (log.mood <= 4) {
    recommendations.push('Engage in activities you enjoy');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Maintain current healthy habits');
    recommendations.push('Continue daily check-ins');
  }
  
  return recommendations;
}

function calculateConfidence(dataPoints: number, variability: number): number {
  let confidence = Math.min(dataPoints * 5, 70);
  confidence -= variability * 0.5;
  return Math.max(30, Math.min(95, confidence));
}
