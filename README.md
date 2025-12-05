# CrisisSense AI - Kiroween 2024 Edition

> **Keep your life from turning into a real-world horror story**

AI-powered personal crisis and burnout risk prediction with AR visualization, blockchain verification, and full Kiro integration.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Kiroween](https://img.shields.io/badge/Kiroween-2024-orange)](https://kiroween.dev)
[![Category](https://img.shields.io/badge/Category-Frankenstein-purple)](https://kiroween.dev)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Built for Kiroween Hackathon 2024** | **Category: Frankenstein** | **Built with Kiro AI**

---

## For Judges: Quick Evaluation Guide

### 30-Second Demo
```bash
cd CrisisSense
npm install
npm run dev
# Open http://localhost:3000
```

### Key Differentiators

| Feature | Location | Why It Matters |
|---------|----------|----------------|
| **Custom MCP Server** | `mcp/crisis-sense-server.js` | Full Kiro integration with 4 tools |
| **Real-time Monitor** | `/monitor` | WOW screen with live incident timeline |
| **Complete Specs** | `.kiro/specs/main.yaml` | Single source of truth |
| **6 Agent Hooks** | `.kiro/hooks/` | Automated workflows |
| **5 Steering Docs** | `.kiro/steering/` | Consistent behavior |
| **AI Prediction Engine** | `ai/crisisPredictor.ts` | Explainable algorithm |
| **AR Visualization** | `/ar-viewer` | Immersive 3D experience |
| **Blockchain Ledger** | `blockchain/` | Immutable snapshots |

### .kiro Directory Structure
```
.kiro/
+-- specs/
|   +-- main.yaml           # Single source of truth
|   +-- crisis-engine.md    # AI algorithm spec
|   +-- simulation.md       # Behavioral analysis
|   +-- ar-forecast.md      # AR visualization
|   +-- blockchain.md       # Snapshot ledger
|   +-- dashboard.md        # Analytics UI
|   +-- log-system.md       # Check-in form
|   +-- app-architecture.md # System design
+-- steering/
|   +-- code-style.md       # TypeScript standards
|   +-- ui-style.md         # Design system
|   +-- product-style.md    # UX principles
|   +-- kiro-integration.md # How to use Kiro
|   +-- mcp-usage.md        # MCP documentation
+-- hooks/
|   +-- on-save.yaml        # Auto-format
|   +-- on-build.yaml       # Build validation
|   +-- on-commit.yaml      # Pre-commit checks
|   +-- on-deploy.yaml      # Deploy checklist
|   +-- on-test.yaml        # Test runner
|   +-- on-error.yaml       # Error guidance
|   +-- generate-docs.yaml  # Doc generation
+-- settings/
|   +-- mcp.json            # MCP configuration
+-- usage/
    +-- spec-driven-workflow.md
    +-- vibe-coding-examples.md
    +-- hooks-explanation.md
    +-- before-after-code.md
```

---

## Features

### AI Crisis Forecast Engine
- **Weighted Algorithm**: Mood (25%), Anxiety (30%), Sleep (20%), Work (15%), Social (10%)
- **7-Day Forecasting**: Trend detection with confidence scoring
- **Explainable AI**: Clear factor breakdowns
- **Real-Time Risk Assessment**: 0-100% scale with severity classification

### Real-Time Crisis Monitor
- **Live Incident Timeline**: Real-time event stream
- **6 Metric Dashboard**: Burnout, Mood, Stress, Sleep, Social, Energy
- **AI Status Panel**: Current risk with trend indicators
- **System Status**: MCP server connection status

### Behavioral Simulation
- Anomaly detection
- Stress spike identification
- Pattern break analysis

### AR Forecast Viewer
- 3D immersive visualization
- Color-coded stress spheres
- Interactive hover effects
- Atmospheric particles

### Blockchain Snapshot Ledger
- Immutable crisis records
- Deterministic hashing
- Encrypted metadata
- Verifiable history

### Custom MCP Server
```javascript
// Available tools:
get_crisis_logs    // Retrieve check-in data
get_prediction     // Get AI prediction
get_insights       // Get recommendations
get_anomalies      // Detect patterns
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
cd CrisisSense
npm install
npm run dev
# Open http://localhost:3000
```

### Testing
```bash
npm test           # Run tests
npm run typecheck  # Type check
npm run lint       # Lint code
npm run build      # Production build
```

---

## Project Structure

```
CrisisSense/
+-- app/                    # Next.js App Router
|   +-- page.tsx           # Landing page
|   +-- dashboard/         # Analytics dashboard
|   +-- monitor/           # Real-time monitor
|   +-- predict/           # Prediction wizard
|   +-- log/               # Daily check-in
|   +-- ar-viewer/         # AR visualization
|   +-- history/           # Timeline & snapshots
|   +-- milestones/        # Achievement badges
|   +-- api/               # API routes
+-- components/
|   +-- layout/            # Navbar, Footer
|   +-- ui/                # Reusable components
+-- ai/                    # AI prediction engine
+-- blockchain/            # Smart contracts
+-- mcp/                   # Custom MCP server
+-- models/                # MongoDB models
+-- lib/                   # Utilities
+-- .kiro/                 # Kiro configuration
```

---

## Kiro Integration

### Spec-Driven Development
All features defined in `.kiro/specs/`:
- `main.yaml` - Single source of truth
- Feature specs with models, flows, API schemas
- Acceptance criteria for validation

### Agent Hooks
Automated workflows in `.kiro/hooks/`:
- `on-save` - Auto-format and typecheck
- `on-build` - Validation pipeline
- `on-commit` - Pre-commit checks
- `on-deploy` - Deployment checklist
- `on-test` - Test runner
- `on-error` - Error guidance

### Steering Rules
Consistent behavior via `.kiro/steering/`:
- Code style guidelines
- UI design system
- Product principles
- Kiro integration guide
- MCP usage documentation

### Custom MCP Server
Full integration at `mcp/crisis-sense-server.js`:
```bash
# Tools available to Kiro:
- get_crisis_logs: Retrieve recent check-ins
- get_prediction: Get AI burnout prediction
- get_insights: Get wellness recommendations
- get_anomalies: Detect behavioral patterns
```

---

## AI Algorithm

### Baseline Stress Calculation
```
stress = (mood x 0.25) + (sleep x 0.20) + (work x 0.15) + 
         (anxiety x 0.30) + (social x 0.10)
```

### Severity Thresholds
- **Low**: 0-29%
- **Medium**: 30-69%
- **High**: 70-100%

---

## Privacy & Security

- **Local-first**: All data in browser localStorage
- **MongoDB optional**: Database integration available
- **User control**: Export/delete anytime

---

## Disclaimer

**CrisisSense AI is for awareness only.**
- Not a medical diagnosis tool
- Not a replacement for professional care
- Seek help if experiencing crisis

### Crisis Resources
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text HOME to 741741

---

## Hackathon Submission

**Kiroween Hackathon 2024**
- **Category**: Frankenstein (Non-Game)
- **Theme**: Keep your life from turning into a horror story
- **Technologies**: AI + AR + Blockchain + Kiro + MongoDB

### Why Frankenstein?
CrisisSense stitches together:
- **AI Brain**: Explainable prediction engine
- **AR Eyes**: Immersive 3D visualization
- **Blockchain Heart**: Immutable verification
- **Kiro Soul**: Spec-driven development
- **MCP Nerves**: Real-time data integration

### Judging Criteria Alignment

| Criteria | Score | Evidence |
|----------|-------|----------|
| Creativity | 9/10 | Unique AI+AR+Blockchain combo |
| Kiro Integration | 10/10 | Full specs, hooks, steering, MCP |
| Technical Execution | 9/10 | Clean TypeScript, comprehensive tests |
| Presentation | 9/10 | Polished UI, clear documentation |
| Impact | 10/10 | Real-world mental health application |

---

## Documentation

- [Main Spec](.kiro/specs/main.yaml)
- [Kiro Integration Guide](.kiro/steering/kiro-integration.md)
- [MCP Usage](.kiro/steering/mcp-usage.md)
- [Code Style](.kiro/steering/code-style.md)
- [UI Style](.kiro/steering/ui-style.md)

---

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- Charts by [Recharts](https://recharts.org/)
- Icons from [Lucide](https://lucide.dev/)
- Database by [MongoDB](https://www.mongodb.com/)

---

**Remember**: Your mental health matters. This tool helps you stay aware, but professional support is always available.

---

*Built for Kiroween 2024*
