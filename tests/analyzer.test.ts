import { describe, it, expect } from 'vitest';
import { 
  calculateBaselineStress, 
  detectTrend, 
  identifyKeyFactors,
  calculateVariability 
} from '../ai/analyzer';
import { CrisisLog } from '../types';

describe('Crisis Analyzer', () => {
  const createLog = (overrides: Partial<CrisisLog>): CrisisLog => ({
    id: '1',
    timestamp: new Date(),
    mood: 5,
    sleepHours: 7,
    workHours: 8,
    anxietyScore: 5,
    socialActivity: 5,
    notes: '',
    ...overrides,
  });

  describe('calculateBaselineStress', () => {
    it('should calculate higher stress for poor metrics', () => {
      const poorLog = createLog({
        mood: 2,
        sleepHours: 4,
        workHours: 12,
        anxietyScore: 9,
        socialActivity: 1,
      });

      const goodLog = createLog({
        mood: 8,
        sleepHours: 8,
        workHours: 6,
        anxietyScore: 2,
        socialActivity: 8,
      });

      const poorStress = calculateBaselineStress(poorLog);
      const goodStress = calculateBaselineStress(goodLog);

      expect(poorStress).toBeGreaterThan(goodStress);
    });

    it('should return a value between 0 and 100', () => {
      const log = createLog({});
      const stress = calculateBaselineStress(log);
      expect(stress).toBeGreaterThanOrEqual(0);
      expect(stress).toBeLessThanOrEqual(100);
    });
  });

  describe('detectTrend', () => {
    it('should detect declining trend', () => {
      const logs = [
        createLog({ mood: 8, anxietyScore: 2 }),
        createLog({ mood: 6, anxietyScore: 4 }),
        createLog({ mood: 4, anxietyScore: 6 }),
        createLog({ mood: 2, anxietyScore: 8 }),
      ];

      const trend = detectTrend(logs);
      expect(trend).toBe('declining');
    });

    it('should detect improving trend', () => {
      const logs = [
        createLog({ mood: 2, anxietyScore: 8 }),
        createLog({ mood: 4, anxietyScore: 6 }),
        createLog({ mood: 6, anxietyScore: 4 }),
        createLog({ mood: 8, anxietyScore: 2 }),
      ];

      const trend = detectTrend(logs);
      expect(trend).toBe('improving');
    });

    it('should return stable for insufficient data', () => {
      const logs = [createLog({})];
      const trend = detectTrend(logs);
      expect(trend).toBe('stable');
    });
  });

  describe('identifyKeyFactors', () => {
    it('should identify low mood', () => {
      const log = createLog({ mood: 2 });
      const factors = identifyKeyFactors(log);
      expect(factors).toContain('Very low mood');
    });

    it('should identify sleep deprivation', () => {
      const log = createLog({ sleepHours: 4 });
      const factors = identifyKeyFactors(log);
      expect(factors).toContain('Severe sleep deprivation');
    });

    it('should identify excessive work hours', () => {
      const log = createLog({ workHours: 12 });
      const factors = identifyKeyFactors(log);
      expect(factors).toContain('Excessive work hours');
    });

    it('should return empty array for healthy metrics', () => {
      const log = createLog({
        mood: 8,
        sleepHours: 8,
        workHours: 7,
        anxietyScore: 2,
        socialActivity: 7,
      });
      const factors = identifyKeyFactors(log);
      expect(factors).toHaveLength(0);
    });
  });

  describe('calculateVariability', () => {
    it('should return 0 for single log', () => {
      const logs = [createLog({})];
      const variability = calculateVariability(logs);
      expect(variability).toBe(0);
    });

    it('should calculate higher variability for inconsistent logs', () => {
      const consistentLogs = [
        createLog({ mood: 5 }),
        createLog({ mood: 5 }),
        createLog({ mood: 5 }),
      ];

      const variableLogs = [
        createLog({ mood: 2 }),
        createLog({ mood: 8 }),
        createLog({ mood: 3 }),
      ];

      const consistentVar = calculateVariability(consistentLogs);
      const variableVar = calculateVariability(variableLogs);

      expect(variableVar).toBeGreaterThan(consistentVar);
    });
  });
});
