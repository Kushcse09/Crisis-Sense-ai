import { describe, it, expect } from 'vitest';
import { predictCrisis } from '../ai/crisisPredictor';
import { CrisisLog } from '../types';

describe('Crisis Prediction Engine', () => {
  it('should return zero risk for empty logs', () => {
    const result = predictCrisis([]);
    expect(result.crisisRisk).toBe(0);
    expect(result.severity).toBe('low');
    expect(result.confidence).toBe(0);
  });

  it('should detect high risk from poor metrics', () => {
    const highRiskLog: CrisisLog = {
      id: '1',
      timestamp: new Date(),
      mood: 2,
      sleepHours: 4,
      workHours: 12,
      anxietyScore: 9,
      socialActivity: 1,
      notes: 'Feeling overwhelmed',
    };

    const result = predictCrisis([highRiskLog]);
    expect(result.crisisRisk).toBeGreaterThan(60);
    expect(result.severity).toBe('high');
  });

  it('should detect low risk from healthy metrics', () => {
    const lowRiskLog: CrisisLog = {
      id: '2',
      timestamp: new Date(),
      mood: 8,
      sleepHours: 8,
      workHours: 7,
      anxietyScore: 2,
      socialActivity: 7,
      notes: 'Feeling great',
    };

    const result = predictCrisis([lowRiskLog]);
    expect(result.crisisRisk).toBeLessThan(30);
    expect(result.severity).toBe('low');
  });

  it('should generate 7-day forecast', () => {
    const log: CrisisLog = {
      id: '3',
      timestamp: new Date(),
      mood: 5,
      sleepHours: 6,
      workHours: 8,
      anxietyScore: 5,
      socialActivity: 5,
      notes: '',
    };

    const result = predictCrisis([log]);
    expect(result.forecast).toHaveLength(7);
    expect(result.forecast.every(v => v >= 0 && v <= 100)).toBe(true);
  });

  it('should include confidence score', () => {
    const log: CrisisLog = {
      id: '4',
      timestamp: new Date(),
      mood: 6,
      sleepHours: 7,
      workHours: 8,
      anxietyScore: 4,
      socialActivity: 6,
      notes: '',
    };

    const result = predictCrisis([log]);
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(100);
  });

  it('should provide explainable factors', () => {
    const log: CrisisLog = {
      id: '5',
      timestamp: new Date(),
      mood: 3,
      sleepHours: 5,
      workHours: 11,
      anxietyScore: 8,
      socialActivity: 2,
      notes: '',
    };

    const result = predictCrisis([log]);
    expect(result.factors).toBeDefined();
    expect(result.factors!.length).toBeGreaterThan(0);
    expect(result.factors![0]).toHaveProperty('factor');
    expect(result.factors![0]).toHaveProperty('weight');
    expect(result.factors![0]).toHaveProperty('impact');
    expect(result.factors![0]).toHaveProperty('whyItMatters');
  });
});
