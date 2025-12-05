# CrisisSense AI - Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## First-Time User Flow

### 1. Landing Page
- See feature overview
- Click **"Start Daily Check-In"**

### 2. Daily Check-In
- Adjust mood slider (1-10)
- Set sleep hours (0-12)
- Set work hours (0-16)
- Set anxiety level (1-10)
- Set social activity (1-10)
- Add optional notes
- Click **"Submit Check-In"**

### 3. Dashboard
- View your crisis risk score
- See 7-day forecast chart
- Check heatmap visualization
- Read recommendations
- Click **"Mint Snapshot"** to save to blockchain

### 4. AR Viewer
- Navigate to **"AR View"** in menu
- See 3D floating spheres
- Hover over spheres for interaction
- Colors indicate risk levels:
  - Blue = Low risk
  - Yellow = Medium risk
  - Red = High risk

### 5. History
- Navigate to **"History"** in menu
- View blockchain snapshot timeline
- See severity markers
- Check transaction details

## Testing Different Scenarios

### Low Risk Profile
```
Mood: 8
Sleep: 8 hours
Work: 7 hours
Anxiety: 3
Social: 7
```
**Expected**: Blue indicators, ~20% risk

### Medium Risk Profile
```
Mood: 5
Sleep: 6 hours
Work: 9 hours
Anxiety: 6
Social: 4
```
**Expected**: Yellow indicators, ~50% risk

### High Risk Profile
```
Mood: 2
Sleep: 4 hours
Work: 12 hours
Anxiety: 9
Social: 1
```
**Expected**: Red indicators, ~85% risk

## Development Commands

```bash
# Development
npm run dev          # Start dev server

# Type Checking
npm run typecheck    # Check TypeScript

# Linting
npm run lint         # Run ESLint

# Building
npm run build        # Production build
npm start            # Start production server
```

## Key Files to Explore

### AI Engine
- `ai/crisisPredictor.ts` - Main prediction logic
- `ai/analyzer.ts` - Stress calculation
- `ai/simulation.ts` - Anomaly detection

### Components
- `components/CheckInForm.tsx` - Daily check-in
- `components/ARForecast.tsx` - 3D visualization
- `components/TrendChart.tsx` - Forecast chart

### Pages
- `app/page.tsx` - Landing page
- `app/dashboard/page.tsx` - Main dashboard
- `app/log/page.tsx` - Check-in form

### Specs
- `.kiro/specs/crisis-engine.md` - AI specification
- `.kiro/specs/app-architecture.md` - Architecture

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  'neon-pink': '#ff0080',  // Change this
  'neon-blue': '#00ffff',  // And this
}
```

### Adjust Risk Thresholds
Edit `ai/crisisPredictor.ts`:
```typescript
const CRISIS_THRESHOLD_LOW = 30;    // Change thresholds
const CRISIS_THRESHOLD_MEDIUM = 60;
const CRISIS_THRESHOLD_HIGH = 80;
```

### Modify Weights
Edit `ai/analyzer.ts`:
```typescript
const MOOD_WEIGHT = 0.25;      // Adjust weights
const ANXIETY_WEIGHT = 0.30;
```

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### TypeScript Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### localStorage Not Working
- Check browser privacy settings
- Enable localStorage
- Try incognito mode

## Learn More

- [Full Documentation](README.md)
- [Architecture Guide](.kiro/specs/app-architecture.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Project Summary](PROJECT_SUMMARY.md)

## Need Help?

### Crisis Resources
- **988** - Suicide Prevention Lifeline
- **741741** - Crisis Text Line (text HOME)

### Technical Support
- Check [GitHub Issues](https://github.com/yourusername/crisissense-ai/issues)
- Read the specs in `.kiro/specs/`
- Review steering docs in `.kiro/steering/`

## Verification Checklist

After setup, verify:
- [ ] Dev server runs without errors
- [ ] Landing page loads
- [ ] Can submit check-in
- [ ] Dashboard shows data
- [ ] AR viewer renders spheres
- [ ] Can mint snapshot
- [ ] History shows timeline

## You're Ready!

Start building mental health awareness tools with CrisisSense AI!

**Remember**: This is for awareness, not diagnosis. Always seek professional help when needed.

---

**Happy Hacking!**
