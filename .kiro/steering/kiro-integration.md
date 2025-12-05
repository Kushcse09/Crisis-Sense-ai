# Kiro Integration Guide

## Overview

CrisisSense AI is built using Kiro's spec-driven development approach. This document explains how to leverage Kiro features effectively when working on this project.

## Spec-Driven Development

### Reading Specs
Before making changes, always read the relevant spec:

```
.kiro/specs/
├── main.yaml           # Single source of truth
├── crisis-engine.md    # AI prediction logic
├── simulation.md       # Behavioral analysis
├── ar-forecast.md      # AR visualization
├── blockchain.md       # Snapshot ledger
├── dashboard.md        # Analytics UI
└── log-system.md       # Check-in form
```

### Using Specs
When implementing features:
1. Reference the spec: "According to crisis-engine.md..."
2. Follow the defined interfaces
3. Match the acceptance criteria
4. Update spec if requirements change

## Agent Hooks

### Available Hooks

| Hook | Trigger | Purpose |
|------|---------|---------|
| `on-save.yaml` | File save | Auto-format, typecheck |
| `on-build.yaml` | Manual | Validate before build |
| `on-commit.yaml` | Manual | Pre-commit checks |
| `on-deploy.yaml` | Manual | Deployment checklist |
| `on-test.yaml` | Manual | Run test suite |
| `on-error.yaml` | Error | Helpful guidance |
| `generate-docs.yaml` | Spec change | Update docs |

### Triggering Hooks
- Manual hooks appear in Kiro's Agent Hooks panel
- Click the hook button to execute
- View output in terminal

## Steering Rules

### Code Style
Follow `.kiro/steering/code-style.md`:
- TypeScript strict mode
- Pure functions preferred
- Descriptive naming
- No magic numbers

### UI Style
Follow `.kiro/steering/ui-style.md`:
- Neon color palette
- Glass panel effects
- Smooth animations
- Dark theme

### Product Style
Follow `.kiro/steering/product-style.md`:
- Empathetic tone
- Low cognitive load
- Accessibility first
- Crisis resources visible

## MCP Integration

### Custom MCP Server
CrisisSense includes a custom MCP server for Kiro:

```javascript
// Tools available:
- get_crisis_logs    // Retrieve check-in data
- get_prediction     // Get AI prediction
- get_insights       // Get recommendations
- get_anomalies      // Detect patterns
```

### Using MCP Tools
Ask Kiro to use crisis data:
- "What's my current burnout risk?"
- "Show me recent crisis logs"
- "What anomalies were detected?"
- "Give me wellness insights"

### Configuration
MCP config at `.kiro/settings/mcp.json`:
```json
{
  "mcpServers": {
    "crisis-sense": {
      "command": "node",
      "args": ["mcp/crisis-sense-server.js"]
    }
  }
}
```

## Development Workflow

### 1. Understand the Spec
```
Read .kiro/specs/[feature].md
Understand models, flows, API
Check acceptance criteria
```

### 2. Follow Steering
```
Apply code-style.md rules
Use ui-style.md components
Maintain product-style.md tone
```

### 3. Implement Feature
```
Write TypeScript code
Follow existing patterns
Add proper types
Handle errors gracefully
```

### 4. Validate
```
Run on-commit hook
Check TypeScript errors
Run tests
Verify UI matches spec
```

### 5. Document
```
Update spec if needed
Add JSDoc comments
Update README if public API
```

## Common Tasks

### Adding a New Component
1. Check ui-style.md for design patterns
2. Create in `components/` directory
3. Use existing UI primitives
4. Add TypeScript types
5. Follow naming conventions

### Modifying AI Logic
1. Read crisis-engine.md spec
2. Understand the algorithm
3. Make changes in `ai/` directory
4. Update tests
5. Verify predictions still accurate

### Adding API Endpoint
1. Create in `app/api/` directory
2. Follow REST conventions
3. Return consistent response format
4. Handle errors properly
5. Update spec if new endpoint

## Kiro Commands

### Useful Prompts
- "Explain the crisis prediction algorithm"
- "Generate a new component following ui-style"
- "Fix TypeScript errors in this file"
- "Add tests for this function"
- "Update the spec for this feature"

### Context References
Use `#` to reference files:
- `#crisis-engine.md` - Reference spec
- `#code-style.md` - Reference guidelines
- `#CrisisLog` - Reference type

## Troubleshooting

### Build Errors
1. Run `on-build` hook
2. Check TypeScript errors
3. Verify imports use `@/` alias
4. Clear `.next` folder if needed

### Test Failures
1. Run `on-test` hook
2. Check test output
3. Verify mock data matches types
4. Update tests if spec changed

### MCP Issues
1. Check server is running
2. Verify mcp.json config
3. Restart Kiro if needed
4. Check server logs

## Best Practices

### DO
- Read specs before coding
- Follow steering guidelines
- Use hooks for validation
- Keep code consistent
- Document changes

### DON'T
- Ignore TypeScript errors
- Skip tests
- Deviate from specs without updating them
- Use magic numbers
- Forget accessibility
