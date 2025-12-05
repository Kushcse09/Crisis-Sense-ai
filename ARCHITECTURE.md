# CrisisSense AI - System Architecture

## High-Level Architecture

```
+-------------------------------------------------------------+
|                        USER BROWSER                          |
|  +--------------------------------------------------------+ |
|  |                    Next.js App                         | |
|  |  +----------+  +----------+  +----------+              | |
|  |  |  Pages   |  |Components|  |   API    |              | |
|  |  +----+-----+  +----+-----+  +----+-----+              | |
|  |       |             |              |                   | |
|  |       +-------------+--------------+                   | |
|  |                     |                                  | |
|  |       +-------------+-------------+                    | |
|  |       |                           |                    | |
|  |  +----v----+  +--------+  +------v------+             | |
|  |  |AI Engine|  |  Data  |  | Blockchain  |             | |
|  |  +---------+  +--------+  +-------------+             | |
|  +--------------------------------------------------------+ |
|                                                              |
|  +--------------------------------------------------------+ |
|  |              localStorage (Client-Side)                 | |
|  |  - Crisis Logs                                          | |
|  |  - Blockchain Snapshots                                 | |
|  +--------------------------------------------------------+ |
+-------------------------------------------------------------+
```

## Data Flow Architecture

```
+--------------+
|     USER     |
+------+-------+
       |
       v
+----------------------------------------------------------+
|                    CHECK-IN FORM                         |
|  - Mood Slider                                           |
|  - Sleep Hours                                           |
|  - Work Hours                                            |
|  - Anxiety Level                                         |
|  - Social Activity                                       |
|  - Notes                                                 |
+------+---------------------------------------------------+
       |
       v
+----------------------------------------------------------+
|                  DATA STORAGE                            |
|  localStorage.setItem('crisis_logs', JSON.stringify())   |
+------+---------------------------------------------------+
       |
       v
+----------------------------------------------------------+
|                   AI ENGINE                              |
|  +----------------+  +----------------+                  |
|  |   Analyzer     |  |   Predictor    |                  |
|  | - Baseline     |  | - Risk Score   |                  |
|  | - Trend        |  | - Severity     |                  |
|  | - Variability  |  | - Forecast     |                  |
|  +--------+-------+  +--------+-------+                  |
|           |                   |                          |
|           +---------+---------+                          |
|                     |                                    |
|           +---------v---------+                          |
|           |    Simulation     |                          |
|           |  - Anomalies      |                          |
|           |  - Stress Spikes  |                          |
|           |  - Sleep Issues   |                          |
|           +---------+---------+                          |
+---------------------+------------------------------------+
                      |
       +--------------+--------------+
       |                             |
       v                             v
+-------------+              +--------------+
|  DASHBOARD  |              |  AR VIEWER   |
| - Heatmap   |              | - 3D Spheres |
| - Charts    |              | - Colors     |
| - Insights  |              | - Animation  |
+-----+-------+              +--------------+
      |
      v
+-----------------------------------------+
|         BLOCKCHAIN MINTING              |
|  - Encrypt Risk                         |
|  - Generate Snapshot ID                 |
|  - Mock/Real Blockchain                 |
|  - Store in localStorage                |
+-----+-----------------------------------+
      |
      v
+-----------------------------------------+
|            HISTORY                      |
|  - Timeline View                        |
|  - Severity Markers                     |
|  - Transaction Details                  |
+-----------------------------------------+
```

## AI Engine Architecture

```
+---------------------------------------------------------+
|                    AI ENGINE                            |
|                                                         |
|  +--------------------------------------------------+  |
|  |              ANALYZER MODULE                     |  |
|  |                                                  |  |
|  |  calculateBaselineStress(log)                   |  |
|  |    |                                            |  |
|  |  Weighted Formula:                              |  |
|  |    mood x 0.25                                  |  |
|  |  + sleep x 0.20                                 |  |
|  |  + work x 0.15                                  |  |
|  |  + anxiety x 0.30                               |  |
|  |  + social x 0.10                                |  |
|  |    |                                            |  |
|  |  Stress Score (0-100)                           |  |
|  |                                                  |  |
|  |  detectTrend(logs[])                            |  |
|  |    |                                            |  |
|  |  Compare first half vs second half              |  |
|  |    |                                            |  |
|  |  'improving' | 'stable' | 'declining'           |  |
|  |                                                  |  |
|  |  calculateVariability(logs[])                   |  |
|  |    |                                            |  |
|  |  Standard Deviation                             |  |
|  +------------------+-------------------------------+  |
|                     |                                  |
|  +------------------v-------------------------------+  |
|  |           CRISIS PREDICTOR MODULE                |  |
|  |                                                  |  |
|  |  predictCrisis(logs[])                          |  |
|  |    |                                            |  |
|  |  1. Calculate current stress                    |  |
|  |  2. Detect trend                                |  |
|  |  3. Measure variability                         |  |
|  |  4. Apply modifiers:                            |  |
|  |     - Declining: +15%                           |  |
|  |     - Improving: -10%                           |  |
|  |     - Variability: +0.3 x stddev                |  |
|  |  5. Clamp to 0-100                              |  |
|  |    |                                            |  |
|  |  Crisis Risk Score                              |  |
|  |    |                                            |  |
|  |  Determine Severity:                            |  |
|  |    - 0-29: Low                                  |  |
|  |    - 30-69: Medium                              |  |
|  |    - 70-100: High                               |  |
|  |    |                                            |  |
|  |  Generate 7-Day Forecast                        |  |
|  |    |                                            |  |
|  |  Create Explanation                             |  |
|  |    |                                            |  |
|  |  Generate Recommendations                       |  |
|  +------------------+-------------------------------+  |
|                     |                                  |
|  +------------------v-------------------------------+  |
|  |          SIMULATION MODULE                       |  |
|  |                                                  |  |
|  |  simulateWeek(logs[])                           |  |
|  |    |                                            |  |
|  |  Calculate Averages                             |  |
|  |    |                                            |  |
|  |  For each day:                                  |  |
|  |    - Check mood anomalies (> 3 below avg)       |  |
|  |    - Detect stress spikes (> 70)                |  |
|  |    - Find sleep disruptions (> 2h below avg)    |  |
|  |    - Identify pattern breaks                    |  |
|  |    |                                            |  |
|  |  Return:                                        |  |
|  |    - Anomalies[]                                |  |
|  |    - StressSpikes[]                             |  |
|  |    - SleepDisruptions[]                         |  |
|  |    - PatternBreaks[]                            |  |
|  +--------------------------------------------------+  |
+---------------------------------------------------------+
```

## Technology Stack

### Frontend Stack
- Next.js 14 (App Router)
  - Server Components
  - Client Components
  - API Routes
  - File-based Routing

- TypeScript 5.3
  - Strict Mode
  - Type Safety
  - Interfaces

- Tailwind CSS 3.4
  - Utility-first
  - Custom Theme
  - Responsive Design

- Recharts 2.10
  - Line Charts
  - Area Charts
  - Responsive

### Backend Stack
- Next.js API Routes
  - POST /api/addLog
  - GET /api/getLogs
  - POST /api/mintSnapshot

- localStorage
  - Client-side Storage
  - JSON Serialization
  - No Server Required

### Blockchain Stack
- Solidity
  - Smart Contract
  - CrisisSnapshotLedger
  - EVM Compatible

- Mock Ledger
  - Fallback System
  - Simulated Transactions
  - Development Mode

## Responsive Design Architecture

### Mobile (< 768px)
- Single column layout
- Stacked components
- Touch-friendly (44x44px)
- Simplified navigation

### Tablet (768px - 1024px)
- 2-column grid
- Adaptive spacing
- Optimized charts

### Desktop (> 1024px)
- 3-column grid
- Full features
- Hover effects
- Side-by-side layouts

---

**Architecture Version**: 1.0.0  
**Last Updated**: December 3, 2024  
**Status**: Production Ready
