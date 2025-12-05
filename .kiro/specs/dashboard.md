# Dashboard Specification

## Purpose
The Dashboard is the central hub displaying crisis predictions, visualizations, insights, and actionable recommendations. It integrates all AI components into a cohesive user experience.

## Components

### SeverityCard
Displays current crisis risk level with color-coded severity indicator.

### Heatmap
7-day grid showing daily stress levels with color gradients.

### TrendChart
Line/area chart visualizing 7-day forecast trajectory.

### LogList
Recent check-ins with key metrics and notes.

### InsightCard
Individual recommendation or anomaly alert.

## Models

### Dashboard State
```typescript
{
  logs: CrisisLog[];
  prediction: CrisisPrediction | null;
  simulation: SimulationResult | null;
  minting: boolean;
}
```

## Flows

### Initial Load Flow
1. Component mounts
2. Load logs from localStorage
3. If logs exist:
   - Run crisis prediction
   - Run behavioral simulation
   - Update state
4. Render components with data

### Mint Snapshot Flow
1. User clicks "Mint Snapshot"
2. Set minting state to true
3. Call mintSnapshot API
4. Save snapshot to storage
5. Show success message
6. Navigate to history page

### Empty State Flow
1. Detect no logs
2. Show empty state message
3. Provide "Create First Check-In" button
4. Navigate to log page

## API Schema

### Dashboard Page
```typescript
/dashboard
- Client component
- Uses hooks: useState, useEffect, useRouter
- Loads data on mount
- Handles snapshot minting
```

## Layout Structure

```
┌─────────────────────────────────────┐
│  Header: Crisis Dashboard           │
└─────────────────────────────────────┘
┌──────────────┬──────────────────────┐
│ SeverityCard │  Analysis Panel      │
│              │  - Explanation       │
│              │  - Confidence        │
│              │  - Mint Button       │
└──────────────┴──────────────────────┘
┌──────────────┬──────────────────────┐
│   Heatmap    │    TrendChart        │
│   (7 days)   │    (Forecast)        │
└──────────────┴──────────────────────┘
┌─────────────────────────────────────┐
│  Recommended Actions                │
│  [InsightCard] [InsightCard]        │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│  Detected Anomalies (if any)        │
│  [InsightCard] [InsightCard]        │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│  Recent Check-Ins                   │
│  [LogList]                          │
└─────────────────────────────────────┘
```

## Error Cases

### No Data
- Display: Empty state with CTA
- Action: Redirect to log page

### Prediction Failure
- Display: Error message
- Fallback: Show logs only

### Minting Failure
- Display: Alert with error
- State: Reset minting flag

## Test Cases

### Test 1: Dashboard with Data
```typescript
Input: 10 logs in storage
Expected: All components render, prediction shown
```

### Test 2: Empty Dashboard
```typescript
Input: 0 logs
Expected: Empty state, "Create First Check-In" button
```

### Test 3: Mint Snapshot Success
```typescript
Action: Click mint button
Expected: Loading state, success alert, navigate to history
```

### Test 4: High Risk Display
```typescript
Input: Logs resulting in 85% risk
Expected: Red severity card, danger alerts, urgent recommendations
```

## Responsive Design

### Desktop (>= 768px)
- 2-column grid for cards
- Full-width charts
- Side-by-side heatmap and trend

### Mobile (< 768px)
- Single column layout
- Stacked components
- Touch-friendly buttons

## Accessibility
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA
- Screen reader friendly descriptions
- Focus indicators on all controls

## Performance
- Client-side rendering for instant updates
- localStorage for fast data access
- Lazy load charts if needed
- Memoize expensive calculations
