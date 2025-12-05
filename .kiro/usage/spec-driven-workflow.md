# Spec-Driven Development Workflow

This document explains how CrisisSense AI was built using Kiro's spec-driven development approach.

## What is Spec-Driven Development?

Spec-driven development is a structured approach where you:
1. Define requirements in natural language
2. Create design specifications
3. Break down into implementation tasks
4. Let Kiro generate code from specs

## Our Workflow

### Phase 1: Requirements Gathering

We started with `.kiro/specs/crisis-engine.md`:

```markdown
# Crisis Prediction Engine

## Requirements
- Analyze mood, sleep, work, anxiety, social activity
- Generate 7-day forecast
- Provide confidence scores
- Explain predictions
```

### Phase 2: Design Specification

Kiro helped us design the architecture:

```markdown
## Design
- Weighted algorithm: mood (25%), anxiety (30%), sleep (20%), work (15%), social (10%)
- Trend detection: compare first half vs second half of data
- Forecasting: exponential smoothing with trend modifiers
```

### Phase 3: Implementation Tasks

Kiro broke it down into tasks:
- [ ] Create `CrisisLog` type
- [ ] Implement `calculateBaselineStress()`
- [ ] Implement `detectTrend()`
- [ ] Implement `generateForecast()`
- [ ] Add confidence scoring
- [ ] Create test suite

### Phase 4: Code Generation

Kiro generated production-ready code for each task, maintaining consistency across files.

## Benefits We Experienced

### 1. Clear Direction
Specs provided a roadmap, eliminating decision paralysis.

### 2. Consistent Implementation
All code followed the same patterns and conventions.

### 3. Easy Collaboration
Specs served as documentation for team members (or future you).

### 4. Rapid Iteration
Changes to specs automatically propagated to code.

### 5. Quality Assurance
Specs included acceptance criteria that became test cases.

## Example: Adding Kiroween Theme

### Spec
```markdown
# Kiroween UI Theme

## Requirements
- Spooky aesthetic without being gimmicky
- Neon orange (#ff6b35) and purple (#8b5cf6) palette
- Fog overlay effect
- Toggle between normal and Kiroween mode
- Maintain professional tone

## Design
- CSS custom properties for colors
- Pseudo-element for fog overlay
- React component for toggle button
- LocalStorage for persistence
```

### Implementation
Kiro generated:
- Updated `globals.css` with theme variables
- Created `KiroweenToggle.tsx` component
- Updated `layout.tsx` to include toggle
- Added animations and transitions

### Result
Complete theme system in ~15 minutes.

## Spec Templates We Used

### Feature Spec Template
```markdown
# Feature Name

## Problem
What problem does this solve?

## Solution
How will we solve it?

## Requirements
- Functional requirement 1
- Functional requirement 2

## Design
- Technical approach
- Data structures
- Algorithms

## Tasks
- [ ] Implementation task 1
- [ ] Implementation task 2
- [ ] Tests
- [ ] Documentation
```

### Component Spec Template
```markdown
# Component Name

## Purpose
What does this component do?

## Props
- prop1: type - description
- prop2: type - description

## State
- state1: type - description

## Behavior
- User action → Component response

## Styling
- Visual appearance
- Animations
- Responsive behavior
```

## Tips for Spec-Driven Development

1. **Start High-Level**: Begin with broad requirements, then drill down
2. **Be Specific**: Vague specs lead to vague code
3. **Include Examples**: Show expected inputs/outputs
4. **Update Specs**: Keep them in sync with implementation
5. **Use Specs as Tests**: Acceptance criteria become test cases

## Kiro-Specific Features

### Spec References
Use `#[[file:path/to/file.ts]]` to reference other files in specs.

### Steering Integration
Specs can reference steering rules for consistent implementation.

### Hook Automation
Hooks can auto-update specs when code changes.

## Conclusion

Spec-driven development with Kiro transformed our workflow:
- **Before**: Hours of planning, inconsistent implementation
- **After**: Clear specs, rapid development, consistent quality

The key is treating specs as living documents that evolve with your project.

---

**Kiroween 2024 - Built with Kiro** 🎃
