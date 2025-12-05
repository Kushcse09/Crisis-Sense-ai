import { describe, it, expect } from 'vitest';
import { simulateWeek } from '../ai/simulation';
import { CrisisLog } from '../types';

describe('Week Simulation', () => {
  const createLog = (day: number, overrides: Partial<CrisisLog> = {}): CrisisLog => ({
    id: `log-${day}`,
    timestamp: new Date(2024, 0, day),
    mood: 5,
    sleepHours: 7,
    workHours: 8,
    anxietyScore: 5,
    socialActivity: 5,
    notes: '',
    ...overrides,
  });

  it('should detect anomalies in weekly data', () => {
    const logs = [
      createLog(1, { mood: 7 }),
      createLog(2, { mood: 7 }),
      createLog(3, { mood: 2 }), // Anomaly
      createLog(4, { mood: 7 }),
      createLog(5, { mood: 7 }),
      createLog(6, { mood: 7 }),
      createLog(7, { mood: 7 }),
    ];

    const result = simulateWeek(logs);
    expect(result.anomalies.length).toBeGreaterThan(0);
  });

  it('should detect stress spikes', () => {
    const logs = [
      createLog(1, { anxietyScore: 3 }),
      createLog(2, { anxietyScore: 3 }),
      createLog(3, { anxietyScore: 9 }), // Spike
      createLog(4, { anxietyScore: 3 }),
      createLog(5, { anxietyScore: 3 }),
      createLog(6, { anxietyScore: 3 }),
      createLog(7, { anxietyScore: 3 }),
    ];

    const result = simulateWeek(logs);
    expect(result.stressSpikes.length).toBeGreaterThan(0);
  });

  it('should detect sleep disruptions', () => {
    const logs = [
      createLog(1, { sleepHours: 8 }),
      createLog(2, { sleepHours: 8 }),
      createLog(3, { sleepHours: 3 }), // Disruption
      createLog(4, { sleepHours: 8 }),
      createLog(5, { sleepHours: 8 }),
      createLog(6, { sleepHours: 8 }),
      createLog(7, { sleepHours: 8 }),
    ];

    const result = simulateWeek(logs);
    expect(result.sleepDisruptions.length).toBeGreaterThan(0);
  });

  it('should detect pattern breaks', () => {
    const logs = [
      createLog(1, { workHours: 8 }),
      createLog(2, { workHours: 8 }),
      createLog(3, { workHours: 14 }), // Pattern break
      createLog(4, { workHours: 8 }),
      createLog(5, { workHours: 8 }),
      createLog(6, { workHours: 8 }),
      createLog(7, { workHours: 8 }),
    ];

    const result = simulateWeek(logs);
    expect(result.patternBreaks.length).toBeGreaterThan(0);
  });

  it('should return empty results for consistent healthy week', () => {
    const logs = Array.from({ length: 7 }, (_, i) => 
      createLog(i + 1, {
        mood: 7,
        sleepHours: 8,
        workHours: 7,
        anxietyScore: 3,
        socialActivity: 7,
      })
    );

    const result = simulateWeek(logs);
    expect(result.anomalies.length).toBe(0);
    expect(result.stressSpikes.length).toBe(0);
    expect(result.sleepDisruptions.length).toBe(0);
  });
});
