# CrisisSense AI - Application Architecture Specification

## Overview
CrisisSense AI is a full-stack Next.js application using App Router, TypeScript, Tailwind CSS, and client-side data persistence. It predicts personal crisis risk using AI analysis, behavioral simulation, AR visualization, and blockchain verification.

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Custom components with ShadCN-inspired design
- **Charts**: Recharts 2.10
- **Icons**: Lucide React

### Backend
- **API Routes**: Next.js API routes
- **Data Storage**: localStorage (client-side)
- **Blockchain**: Solidity smart contract + mock ledger

### AI/ML
- **Crisis Prediction**: Custom weighted algorithm
- **Behavioral Simulation**: Pattern detection engine
- **Forecasting**: Time-series projection

## Directory Structure

```
/
├── app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Global styles
│   ├── dashboard/
│   │   └── page.tsx            # Main dashboard
│   ├── log/
│   │   └── page.tsx            # Daily check-in form
│   ├── ar-viewer/
│   │   └── page.tsx            # AR forecast viewer
│   ├── history/
│   │   └── page.tsx            # Blockchain snapshots
│   └── api/
│       ├── addLog/route.ts     # Log creation endpoint
│       ├── getLogs/route.ts    # Log retrieval endpoint
│       └── mintSnapshot/route.ts # Blockchain minting
├── components/
│   ├── ARForecast.tsx          # 3D visualization
│   ├── CheckInForm.tsx         # Daily check-in form
│   ├── Heatmap.tsx             # 7-day stress heatmap
│   ├── TrendChart.tsx          # Forecast line chart
│   ├── SeverityCard.tsx        # Risk level display
│   ├── InsightCard.tsx         # Recommendation card
│   ├── LogList.tsx             # Recent check-ins
│   └── SnapshotTimeline.tsx    # Blockchain history
├── ai/
│   ├── crisisPredictor.ts      # Main prediction engine
│   ├── analyzer.ts             # Stress calculation
│   ├── severityExplainer.ts    # Risk interpretation
│   ├── simulation.ts           # Behavioral simulation
│   └── engine.ts               # Integration layer
├── blockchain/
│   ├── contract.sol            # Solidity smart contract
│   └── mintSnapshot.ts         # Minting logic
├── data/
│   └── storage.ts              # localStorage wrapper
├── types/
│   └── index.ts                # TypeScript definitions
├── .kiro/
│   ├── specs/                  # Feature specifications
│   ├── steering/               # Development guidelines
│   └── hooks/                  # Agent hooks
└── public/
    └── assets/                 # Static assets
```

## Data Flow

### Check-In Flow
```
User Input → CheckInForm → addLog() → localStorage → Dashboard
```

### Prediction Flow
```
localStorage → loadLogs() → predictCrisis() → Dashboard Components
```

### Blockchain Flow
```
Dashboard → mintSnapshot() → Smart Contract/Mock → localStorage → History
```

## Component Architecture

### Page Components (Client)
- Handle routing and navigation
- Manage component state
- Orchestrate data loading
- Handle user interactions

### UI Components (Client)
- Pure presentation components
- Receive data via props
- Emit events via callbacks
- Reusable across pages

### AI Modules (Pure Functions)
- No side effects
- Deterministic outputs
- Testable in isolation
- Composable functions

### Data Layer
- localStorage abstraction
- JSON serialization
- Type-safe interfaces
- Error handling

## State Management

### Client-Side State
- React useState for component state
- useEffect for data loading
- No global state library (keeps it simple)
- localStorage as persistence layer

### Data Synchronization
- Load on component mount
- Save immediately after changes
- No server sync (fully client-side)

## API Design

### REST Endpoints
```
POST /api/addLog
GET  /api/getLogs
POST /api/mintSnapshot
```

### Response Format
```typescript
{
  success: boolean;
  data?: any;
  error?: string;
}
```

## Security Considerations

### Data Privacy
- All data stored locally
- No server transmission
- User controls all data
- Encryption for blockchain snapshots

### Input Validation
- Range checks on all numeric inputs
- Sanitize text inputs
- Type checking with TypeScript
- Error boundaries for crashes

### XSS Prevention
- React auto-escaping
- No dangerouslySetInnerHTML
- Sanitize user notes

## Performance Optimization

### Client-Side
- Lazy load charts
- Memoize expensive calculations
- Debounce slider inputs
- Virtual scrolling for long lists (future)

### Bundle Size
- Tree-shaking enabled
- Code splitting by route
- Minimal dependencies
- No heavy ML libraries

## Accessibility

### WCAG AA Compliance
- Color contrast ratios
- Keyboard navigation
- ARIA labels
- Screen reader support

### Responsive Design
- Mobile-first approach
- Touch-friendly controls
- Adaptive layouts
- Readable font sizes

## Testing Strategy

### Unit Tests
- AI algorithm functions
- Data transformation logic
- Utility functions

### Integration Tests
- Component rendering
- Form submissions
- Data persistence

### E2E Tests
- Complete user flows
- Cross-browser testing
- Mobile device testing

## Deployment

### Build Process
```bash
npm install
npm run build
npm start
```

### Environment
- Node.js 18+
- Modern browsers (ES2020+)
- localStorage enabled

### Hosting Options
- Vercel (recommended)
- Netlify
- Self-hosted Node.js

## Future Enhancements

### Phase 2
- Real blockchain integration
- Server-side data sync
- User authentication
- Data export/import

### Phase 3
- Machine learning models
- Predictive analytics
- Social features
- Professional integration

### Phase 4
- Mobile apps (React Native)
- Wearable device integration
- Real-time monitoring
- Crisis intervention automation
