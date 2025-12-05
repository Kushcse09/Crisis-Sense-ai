# Changelog - CrisisSense AI

All notable changes to this project will be documented in this file.

## [2.0.0] - Kiroween Edition - 2024-12-04

### Kiroween Theme
- Added spooky Halloween aesthetic with neon-glow theme
- Implemented "Kiroween Mode" toggle with fog overlay and bat icons
- Added pulsing danger colors on high-risk readings
- Integrated subtle ghost/bat accents throughout UI
- Updated color palette: neon orange + purple highlights
- Added flicker effects on high-risk dashboard cards
- Enhanced AR sphere with pumpkin-orange glow for risk > 80%

### AI Engine Improvements
- **Context-Aware Heuristics**: Enhanced prediction with multi-factor analysis
- **Trigger Events Detection**: Added support for life event tracking
- **Confidence Scoring**: All predictions now include confidence metrics
- **Weighted Exponential Smoothing**: Improved 7-day forecasting accuracy
- **Explainable AI**: Structured factor explanations with impact weights
- **Pattern Recognition**: Better detection of sleep + isolation + overwork combinations

### AR Visualization Enhancements
- Added danger glow effects for high-risk predictions
- Implemented floating particle system (fog/smoke atmosphere)
- Dynamic color transitions based on risk category
- Optional ambient sound cues for high-risk states
- Improved sphere animations and interactions

### Blockchain Upgrades
- Deterministic fake hash generation for mock mode
- Enhanced metadata structure with change tracking
- "Kiroween Ledger Seal" animation on snapshot minting
- Wax stamp card animation effect
- UUID-based snapshot identification

### Testing Infrastructure
- Added comprehensive test suite with Vitest
- Unit tests for crisis prediction engine
- Tests for analyzer functions
- Week simulation testing
- Test coverage for all core AI functions

### Kiro Documentation
- Added `.kiro/usage/` documentation folder
- Vibe coding examples
- Spec-driven workflow documentation
- Hooks explanation and usage
- Steering influence examples
- Before/after code comparisons

### Kiro Hooks
- `on-generate-component.yaml`: Auto-create component skeletons
- `on-spec-update.yaml`: Dependency checking and file mapping
- `on-ui-change.yaml`: Enforce UI style rules

### Deployment and DevOps
- Added Vercel deployment configuration
- Created comprehensive `.env.example`
- Optimized build process
- Added demo assets folder structure

### Documentation
- Created `DEVPOST_SUMMARY.md` for hackathon submission
- Added `DEMO_SCRIPT.md` for 3-minute walkthrough
- Enhanced README with Kiroween branding
- Added integration guide
- Created quick start documentation

### Technical Improvements
- Frontend-backend integration complete
- CORS configuration for API endpoints
- API service layer with error handling
- Real-time prediction API
- Check-in data persistence endpoints

### UI/UX Enhancements
- Micro-animations for all interactive cards
- Fog gradient layer for atmospheric effect
- Responsive design improvements
- Accessibility enhancements
- Professional mental health tone maintained

## [1.0.0] - Initial Release - 2024-11-XX

### Added
- AI-powered crisis prediction engine
- 7-day forecast visualization
- Daily check-in system
- AR mood visualization
- Blockchain snapshot ledger (mock)
- Dashboard with trend charts
- Heatmap visualization
- Risk assessment algorithm
- Recommendation system

### Features
- Mood tracking (1-10 scale)
- Sleep hours monitoring
- Work hours tracking
- Anxiety level assessment
- Social activity measurement
- Pattern detection
- Anomaly identification
- Trend analysis

---

**Category**: Frankenstein (Non-Game)  
**Hackathon**: Kiroween 2024  
**Built with**: Next.js 14, TypeScript, Tailwind CSS, Kiro AI
