# Behavioral Simulation Engine Specification

## Purpose
The Behavioral Simulation Engine detects anomalies, stress spikes, sleep disruptions, and pattern breaks in user behavior. It identifies early warning signs that may not be obvious from individual data points.

## Models

### SimulationResult
```typescript
{
  anomalies: Anomaly[];
  stressSpikes: StressSpike[];
  sleepDisruptions: SleepDisruption[];
  patternBreaks: PatternBreak[];
}
```

### Anomaly
```typescript
{
  day: number; // Index in 7-day window
  type: string; // 'mood_drop', 'anxiety_spike', etc.
  severity: number; // 0-10 scale
  description: string;
}
```

### StressSpike
```typescript
{
  day: number;
  intensity: number; // Stress level
  trigger: string; // Identified cause
}
```

### SleepDisruption
```typescript
{
  day: number;
  hoursLost: number; // Deviation from average
  impact: number; // Calculated impact score
}
```

### PatternBreak
```typescript
{
  day: number;
  pattern: string; // 'work_hours', 'social_withdrawal'
  deviation: number; // Magnitude of break
}
```

## Algorithms

### Anomaly Detection
Compares each day's metrics against 7-day averages:
- Mood drop: > 3 points below average
- Sleep crash: > 2 hours below average
- Work overload: > 3 hours above average
- Social isolation: < 2 when average is healthy

### Stress Spike Identification
Flags days where calculated stress exceeds 70%, identifies primary trigger factor.

### Pattern Break Analysis
Detects significant deviations from established patterns:
- Work hours: > 3 hours above average
- Social withdrawal: Sudden drop in social activity

### Trigger Identification
Priority-based trigger detection:
1. Excessive work hours (> 10)
2. Sleep deprivation (< 5)
3. High anxiety (>= 8)
4. Social isolation (<= 2)
5. Low mood (<= 3)

## Flows

### Simulation Flow
1. Load last 7 days of logs
2. Calculate averages for each metric
3. Iterate through each day:
   - Check for mood anomalies
   - Detect stress spikes
   - Identify sleep disruptions
   - Find pattern breaks
4. Aggregate all findings
5. Return simulation result

### Anomaly Simulation (Testing)
Generates random anomalies for testing and demonstration purposes.

## API Schema

### simulateWeek(logs: CrisisLog[]): SimulationResult
Main simulation function that analyzes a week of data.

### simulateAnomaly(): Anomaly
Generates a random anomaly for testing purposes.

## Error Cases

### Insufficient Data
- Input: < 7 logs
- Output: Empty arrays for all categories

### No Anomalies
- Input: Perfectly stable data
- Output: Empty arrays (valid result)

## Test Cases

### Test 1: Mood Drop Detection
```typescript
Input: 7 logs with day 5 having mood = 2, others = 7
Expected: Anomaly detected on day 5, type: 'mood_drop'
```

### Test 2: Stress Spike
```typescript
Input: Day with mood=2, sleep=4, anxiety=9
Expected: StressSpike with high intensity, trigger identified
```

### Test 3: Sleep Disruption
```typescript
Input: Average sleep = 7h, day 3 = 4h
Expected: SleepDisruption with hoursLost = 3
```

### Test 4: Work Pattern Break
```typescript
Input: Average work = 8h, day 6 = 14h
Expected: PatternBreak for 'work_hours', deviation = 6
```

## Architecture Diagram

```
┌─────────────────┐
│  7-Day Logs     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Calculate Avg   │
│  - Mood         │
│  - Sleep        │
│  - Work         │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Parallel Detection             │
│  ┌──────────┐  ┌──────────┐   │
│  │Anomalies │  │  Spikes  │   │
│  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐   │
│  │  Sleep   │  │ Patterns │   │
│  └──────────┘  └──────────┘   │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────┐
│ Aggregate       │
│ Results         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Dashboard       │
│ Insights        │
└─────────────────┘
```
