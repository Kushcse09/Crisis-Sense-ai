# AR Forecast Viewer Specification

## Purpose
The AR Forecast Viewer provides an immersive 3D visualization of the 7-day crisis forecast using floating spheres with color-coded risk levels and dynamic animations.

## Models

### ARForecastProps
```typescript
{
  forecast: number[]; // 7-day risk array (0-100)
}
```

### Sphere Visualization
```typescript
{
  position: { x, y, z };
  size: number; // Based on risk level
  color: string; // Risk-based color
  label: string; // Day number
  animation: string; // Float effect
}
```

## Algorithms

### Color Mapping
- Risk >= 70: Red (#ff3366) - Danger
- Risk >= 40: Yellow (#ffaa00) - Warning
- Risk < 40: Blue (#00ccff) - Calm

### Size Calculation
```
size = 40 + (risk / 100) * 60
Range: 40px (low risk) to 100px (high risk)
```

### Position Calculation
```
x = (index - 3) * 120  // Horizontal spread
y = sin(index * 0.5) * 30  // Wave pattern
z = 0  // Flat plane (can be extended for true 3D)
```

### Animation
- Float animation: 3s ease-in-out infinite
- Staggered delay: index * 0.2s
- Hover scale: 1.1x

## Flows

### Rendering Flow
1. Receive forecast array
2. Clear previous scene
3. For each day in forecast:
   - Calculate color based on risk
   - Calculate size based on risk
   - Calculate position based on index
   - Create sphere element
   - Apply styles and animations
   - Add day label
   - Append to scene
4. Enable hover interactions

### Interaction Flow
- Hover: Scale up sphere, show tooltip
- Click: (Future) Show detailed day breakdown

## API Schema

### ARForecast Component
```typescript
<ARForecast forecast={number[]} />
```

Props:
- forecast: Array of 7 risk values (0-100)

## Error Cases

### Empty Forecast
- Input: []
- Output: Empty scene with message

### Invalid Values
- Input: Values outside 0-100
- Handling: Clamp to valid range

### Missing Data
- Input: < 7 values
- Handling: Render available spheres only

## Test Cases

### Test 1: High Risk Visualization
```typescript
Input: [85, 90, 88, 92, 87, 89, 91]
Expected: 7 large red spheres with glow effect
```

### Test 2: Mixed Risk Levels
```typescript
Input: [25, 45, 65, 80, 60, 40, 30]
Expected: Blue, yellow, yellow, red, yellow, yellow, blue
```

### Test 3: Low Risk Stable
```typescript
Input: [20, 22, 18, 21, 19, 23, 20]
Expected: 7 small blue spheres, similar sizes
```

### Test 4: Animation Timing
```typescript
Input: Any forecast
Expected: Staggered float animations, 0.2s delay between spheres
```

## Architecture Diagram

```
┌─────────────────┐
│  Forecast Data  │
│  [7 risk values]│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  AR Component   │
│  - useEffect    │
│  - sceneRef     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Sphere Generation Loop         │
│  For each day:                  │
│  ┌──────────┐  ┌──────────┐   │
│  │  Color   │  │   Size   │   │
│  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐   │
│  │ Position │  │Animation │   │
│  └──────────┘  └──────────┘   │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────┐
│  DOM Rendering  │
│  - Spheres      │
│  - Labels       │
│  - Animations   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  User View      │
│  (Interactive)  │
└─────────────────┘
```

## Future Enhancements
- True 3D using Three.js or A-Frame
- VR/AR device support
- Gesture controls
- Sphere rotation on hover
- Particle effects for high risk
- Sound feedback
