export type SeverityLevel = 'low' | 'medium' | 'high';

export interface CrisisLog {
  id: string;
  timestamp: Date;
  mood: number; // 1-10
  sleepHours: number;
  workHours: number;
  anxietyScore: number; // 1-10
  socialActivity: number; // 1-10
  notes: string;
}

export interface CrisisPrediction {
  crisisRisk: number; // 0-100
  severity: SeverityLevel;
  forecast: number[]; // 7 days predicted stress
  explanation: string;
  recommendedActions: string[];
  confidence: number;
  factors?: Array<{
    factor: string;
    weight: number;
    impact: 'high' | 'medium' | 'low';
    whyItMatters: string;
  }>;
}

export interface SimulationResult {
  anomalies: Anomaly[];
  stressSpikes: StressSpike[];
  sleepDisruptions: SleepDisruption[];
  patternBreaks: PatternBreak[];
}

export interface Anomaly {
  day: number;
  type: string;
  severity: number;
  description: string;
}

export interface StressSpike {
  day: number;
  intensity: number;
  trigger: string;
}

export interface SleepDisruption {
  day: number;
  hoursLost: number;
  impact: number;
}

export interface PatternBreak {
  day: number;
  pattern: string;
  deviation: number;
}

export interface BlockchainSnapshot {
  success: boolean;
  snapshotId: string;
  txHash?: string;
  mock?: boolean;
  timestamp: Date;
  encryptedRisk: string;
  severity: SeverityLevel;
  summary: string;
  metadata?: {
    timestamp: string;
    riskScore: number;
    riskCategory: SeverityLevel;
    changesSinceLast: string;
    uuid: string;
    pseudoTxHash: string;
  };
}

export interface DailyInsight {
  date: Date;
  riskScore: number;
  trend: 'improving' | 'stable' | 'declining';
  keyFactors: string[];
  recommendation: string;
}
