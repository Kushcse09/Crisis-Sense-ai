# Code Style Guidelines

## TypeScript Standards

### Strict Mode
- Enable strict TypeScript checking
- No implicit any
- Strict null checks
- No unused variables

### Type Definitions
```typescript
// ✅ Good: Explicit types
function calculateRisk(log: CrisisLog): number {
  return log.mood * 10;
}

// ❌ Bad: Implicit any
function calculateRisk(log) {
  return log.mood * 10;
}
```

### Interfaces Over Types
```typescript
// ✅ Preferred
interface CrisisLog {
  id: string;
  mood: number;
}

// ⚠️ Use only for unions/intersections
type SeverityLevel = 'low' | 'medium' | 'high';
```

## Function Design

### Pure Functions
```typescript
// ✅ Pure: No side effects
function calculateStress(mood: number, anxiety: number): number {
  return (mood + anxiety) / 2;
}

// ❌ Impure: Modifies external state
let globalRisk = 0;
function calculateStress(mood: number) {
  globalRisk = mood * 10; // Side effect
  return globalRisk;
}
```

### Single Responsibility
Each function should do one thing well.

```typescript
// ✅ Good: Focused function
function getSeverityColor(severity: SeverityLevel): string {
  switch (severity) {
    case 'high': return '#ff3366';
    case 'medium': return '#ffaa00';
    case 'low': return '#00ccff';
  }
}

// ❌ Bad: Multiple responsibilities
function getSeverityInfo(severity: SeverityLevel) {
  const color = /* ... */;
  const label = /* ... */;
  const description = /* ... */;
  const icon = /* ... */;
  return { color, label, description, icon };
}
```

## Naming Conventions

### Variables
- camelCase for variables and functions
- PascalCase for components and types
- UPPER_SNAKE_CASE for constants

```typescript
const CRISIS_THRESHOLD = 70;
const userLogs: CrisisLog[] = [];
function predictCrisis() {}
interface CrisisPrediction {}
```

### Descriptive Names
```typescript
// ✅ Clear intent
const averageSleepHours = logs.reduce(...) / logs.length;

// ❌ Unclear
const avg = logs.reduce(...) / logs.length;
```

## No Magic Numbers

```typescript
// ❌ Bad: Magic numbers
if (risk > 70) {
  severity = 'high';
}

// ✅ Good: Named constants
const CRISIS_THRESHOLD_HIGH = 70;
if (risk > CRISIS_THRESHOLD_HIGH) {
  severity = 'high';
}
```

## Modular Architecture

### File Organization
- One component per file
- Related functions grouped in modules
- Shared types in types/index.ts
- No circular dependencies

### Imports
```typescript
// ✅ Organized imports
import { CrisisLog, CrisisPrediction } from '@/types';
import { calculateBaselineStress } from '@/ai/analyzer';
import { predictCrisis } from '@/ai/crisisPredictor';

// ❌ Disorganized
import { predictCrisis } from '@/ai/crisisPredictor';
import { CrisisLog } from '@/types';
import { calculateBaselineStress } from '@/ai/analyzer';
import { CrisisPrediction } from '@/types';
```

## Error Handling

### Graceful Degradation
```typescript
// ✅ Handle errors gracefully
function loadLogs(): CrisisLog[] {
  try {
    const data = localStorage.getItem('logs');
    return data ? JSON.parse(data) : [];
  } catch {
    return []; // Fallback to empty array
  }
}
```

### Validation
```typescript
// ✅ Validate inputs
function predictCrisis(logs: CrisisLog[]): CrisisPrediction {
  if (logs.length === 0) {
    return getEmptyPrediction();
  }
  // ... proceed with prediction
}
```

## Comments

### When to Comment
- Complex algorithms
- Non-obvious business logic
- Public API documentation
- TODO/FIXME markers

### When NOT to Comment
- Obvious code
- Redundant descriptions
- Commented-out code (delete it)

```typescript
// ✅ Good: Explains why
// Use weighted average to prioritize anxiety over other factors
const stress = mood * 0.25 + anxiety * 0.30 + sleep * 0.20;

// ❌ Bad: States the obvious
// Calculate stress
const stress = mood * 0.25 + anxiety * 0.30;
```

## React Best Practices

### Component Structure
```typescript
// ✅ Proper structure
export default function Component({ prop }: Props) {
  // 1. Hooks
  const [state, setState] = useState();
  
  // 2. Effects
  useEffect(() => {}, []);
  
  // 3. Handlers
  const handleClick = () => {};
  
  // 4. Render
  return <div />;
}
```

### Props Destructuring
```typescript
// ✅ Destructure props
function Card({ title, description }: CardProps) {
  return <div>{title}</div>;
}

// ❌ Don't use props object
function Card(props: CardProps) {
  return <div>{props.title}</div>;
}
```

## Performance

### Avoid Unnecessary Re-renders
```typescript
// ✅ Memoize expensive calculations
const prediction = useMemo(() => predictCrisis(logs), [logs]);

// ✅ Callback stability
const handleSubmit = useCallback(() => {}, [deps]);
```

### Lazy Loading
```typescript
// ✅ Code splitting
const ARForecast = lazy(() => import('@/components/ARForecast'));
```
