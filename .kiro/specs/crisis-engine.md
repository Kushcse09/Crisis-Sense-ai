# Crisis Prediction Engine Specification

## Purpose
The Crisis Prediction Engine is the core AI component that analyzes user behavioral data to predict personal crisis and burnout risk. It processes daily check-in logs and generates risk scores, severity levels, 7-day forecasts, and actionable recommendations.

## Models

### Input Model: CrisisLog
```typescript
{
  id: string;
  timestamp: Date;
  mood: number; // 1-10 scale
  sleepHours: number; // 0-12 hours
  workHours: number; // 0-16 hours
  anxietyScore: number; // 1-10 scale
  socialActivity: number; // 1-10 scale
  notes: string; // Free text
}
```

### Output Model: CrisisPrediction
```typescript
{
  crisisRisk: number; // 0-100 percentage
  severity: 'low' | 'medium' | 'high';
  forecast: number[]; // 7-day predicted stress array
  explanation: string; // Human-readable analysis
  recommendedActions: string[]; // Actionable suggestions
  confidence: number; // 0-100 prediction confidence
}
```

## Algorithms

### Baseline Stress Calculation
Weighted formula combining multiple factors:
- Mood: 25% weight (inverted: low mood = high stress)
- Sleep: 20% weight (< 6 hours triggers penalty)
- Work: 15% weight (> 8 hours triggers penalty)
- Anxiety: 30% weight (direct correlation)
- Social: 10% weight (inverted: low social = higher stress)

### Trend Detection
Compares first half vs second half of recent 7-day window:
- Difference > 10: declining trend
- Difference < -10: improving trend
- Otherwise: stable trend

### Variability Analysis
Calculates standard deviation of stress scores to measure consistency. High variability indicates unpredictable patterns and increases risk.

### Forecast Generation
Projects 7 days forward using:
- Current risk as baseline
- Trend modifier (+2 declining, -2 improving)
- Random noise (±2.5) for realistic variation
- Clamped to 0-100 range

## Flows

### Prediction Flow
1. Load historical logs (last 14 days preferred)
2. Calculate baseline stress for latest log
3. Detect trend across recent logs
4. Calculate variability
5. Compute crisis risk with trend adjustment
6. Determine severity level
7. Generate 7-day forecast
8. Create explanation and recommendations
9. Calculate confidence score
10. Return complete prediction

### Severity Thresholds
- Low: 0-29%
- Medium: 30-69%
- High: 70-100%

## API Schema

### predictCrisis(logs: CrisisLog[]): CrisisPrediction
Main prediction function that orchestrates the entire analysis pipeline.

### calculateBaselineStress(log: CrisisLog): number
Computes weighted stress score for a single log entry.

### detectTrend(logs: CrisisLog[]): 'improving' | 'stable' | 'declining'
Analyzes trajectory of stress levels over time.

### identifyKeyFactors(log: CrisisLog): string[]
Extracts specific concerning factors from latest log.

## Error Cases

### No Data
- Input: Empty logs array
- Output: Zero risk, low severity, empty forecast, prompt to start logging

### Insufficient Data
- Input: < 3 logs
- Output: Reduced confidence, stable trend assumption, limited insights

### Invalid Data
- Input: Missing required fields or out-of-range values
- Handling: Skip invalid logs, use available valid data

## Test Cases

### Test 1: High Risk Detection
```typescript
Input: {
  mood: 2,
  sleepHours: 4,
  workHours: 12,
  anxietyScore: 9,
  socialActivity: 1
}
Expected: crisisRisk >= 70, severity: 'high'
```

### Test 2: Low Risk Stable
```typescript
Input: {
  mood: 8,
  sleepHours: 8,
  workHours: 7,
  anxietyScore: 3,
  socialActivity: 7
}
Expected: crisisRisk <= 30, severity: 'low'
```

### Test 3: Declining Trend
```typescript
Input: 7 logs with progressively worsening metrics
Expected: trend: 'declining', increased risk modifier
```

### Test 4: Forecast Accuracy
```typescript
Input: Stable logs with risk = 50
Expected: Forecast values oscillate around 50 ± 10
```

## Architecture Diagram

```
┌─────────────────┐
│  User Input     │
│  (Daily Logs)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Analyzer      │
│  - Baseline     │
│  - Trend        │
│  - Variability  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Crisis Predictor│
│  - Risk Score   │
│  - Severity     │
│  - Forecast     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Explainer      │
│  - Insights     │
│  - Actions      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Dashboard UI   │
└─────────────────┘
```
