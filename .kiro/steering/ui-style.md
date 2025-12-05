# UI Style Guidelines

## Design System

### Color Palette

#### Primary Colors
```css
--neon-pink: #ff0080
--neon-blue: #00ffff
--neon-purple: #aa00ff
--neon-green: #00ff88
```

#### Semantic Colors
```css
--danger: #ff3366   /* High risk */
--warning: #ffaa00  /* Medium risk */
--calm: #00ccff     /* Low risk */
```

#### Neutrals
```css
--gray-950: #0a0a14  /* Background */
--gray-900: #1a1a2e  /* Cards */
--gray-800: #2a2a3e  /* Inputs */
--gray-700: #3a3a4e  /* Borders */
--gray-400: #9ca3af  /* Secondary text */
--gray-300: #d1d5db  /* Primary text */
```

## Typography

### Font Family
- Primary: Inter (sans-serif)
- Monospace: System monospace for code

### Scale
```css
text-xs: 0.75rem    /* 12px */
text-sm: 0.875rem   /* 14px */
text-base: 1rem     /* 16px */
text-lg: 1.125rem   /* 18px */
text-xl: 1.25rem    /* 20px */
text-2xl: 1.5rem    /* 24px */
text-4xl: 2.25rem   /* 36px */
text-6xl: 3.75rem   /* 60px */
```

### Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## Spacing

### Scale (Tailwind)
```
1: 0.25rem   (4px)
2: 0.5rem    (8px)
3: 0.75rem   (12px)
4: 1rem      (16px)
6: 1.5rem    (24px)
8: 2rem      (32px)
12: 3rem     (48px)
```

### Component Spacing
- Card padding: p-6 (24px)
- Section margin: mb-8 (32px)
- Grid gap: gap-6 (24px)
- Button padding: px-8 py-3

## Components

### Cards
```tsx
<div className="bg-gray-900/50 rounded-lg p-6 border border-neon-purple/30">
  {/* Content */}
</div>
```

Features:
- Semi-transparent background
- Rounded corners (8px)
- Subtle neon border
- Consistent padding

### Buttons

#### Primary
```tsx
<button className="px-8 py-3 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg font-semibold hover:opacity-90 transition-all hover:scale-105">
  Action
</button>
```

#### Secondary
```tsx
<button className="px-6 py-2 bg-gray-800 border border-neon-blue rounded-lg hover:bg-gray-700">
  Action
</button>
```

### Form Inputs

#### Sliders
```tsx
<input
  type="range"
  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-pink"
/>
```

#### Text Areas
```tsx
<textarea
  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-neon-pink"
/>
```

## Visual Effects

### Glow Effects
```css
box-shadow: 0 0 20px #ff008080;
```

Use for:
- High-priority buttons
- Active states
- Risk indicators

### Animations

#### Pulse (Slow)
```tsx
<div className="animate-pulse-slow">
```

Use for: Attention-grabbing elements

#### Hover Scale
```tsx
<div className="hover:scale-105 transition-all">
```

Use for: Interactive cards and buttons

#### Float
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
```

Use for: AR spheres, decorative elements

## Layout

### Container
```tsx
<div className="max-w-7xl mx-auto px-4 py-8">
```

### Grid Layouts
```tsx
{/* 2-column on desktop */}
<div className="grid md:grid-cols-2 gap-6">

{/* 3-column on desktop */}
<div className="grid md:grid-cols-3 gap-6">
```

### Responsive Breakpoints
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

## Dark Theme

### Background Layers
1. Base: gray-950 (darkest)
2. Cards: gray-900/50 (semi-transparent)
3. Inputs: gray-800 (solid)
4. Overlays: gray-900 (solid)

### Text Hierarchy
1. Primary: white / gray-300
2. Secondary: gray-400
3. Disabled: gray-600

## Accessibility

### Color Contrast
- Text on dark background: >= 4.5:1
- Large text: >= 3:1
- Interactive elements: Clear focus states

### Focus States
```tsx
<button className="focus:outline-none focus:ring-2 focus:ring-neon-pink">
```

### Touch Targets
- Minimum size: 44x44px
- Adequate spacing between targets
- Clear hover/active states

## Iconography

### Icon Library
- Lucide React for UI icons
- Emoji for decorative/semantic icons

### Usage
```tsx
import { AlertTriangle, TrendingUp } from 'lucide-react';

<AlertTriangle className="w-5 h-5 text-danger" />
```

### Emoji Semantic Mapping
- 🧠 AI/Intelligence
- 🔮 Prediction/Forecast
- 🥽 AR/Visualization
- ⛓️ Blockchain
- ⚠️ Warning/High Risk
- ⚡ Medium Risk
- ✓ Low Risk/Success
- 💡 Insight/Tip

## Smooth Animations

### Transitions
```css
transition-all duration-300 ease-in-out
```

### Hover Effects
- Opacity: 0.9
- Scale: 1.05
- Border glow intensity

### Loading States
- Skeleton screens
- Spinner with neon glow
- Smooth fade-ins

## Minimal Layout

### Principles
- Generous whitespace
- Clear visual hierarchy
- Focused content areas
- No clutter

### Navigation
- Sticky top nav
- Clear active states
- Minimal menu items
- Smooth transitions

## Empathetic Tone

### Visual Language
- Soft glows (not harsh)
- Calming blues for low risk
- Gradual color transitions
- Rounded corners (friendly)

### Messaging
- Supportive, not alarming
- Clear, not technical
- Actionable, not vague
- Encouraging, not judgmental
