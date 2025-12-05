# Kiro Hooks in CrisisSense AI

Hooks are automated workflows that trigger when specific events occur in your development process.

## What Are Hooks?

Hooks allow Kiro to:
- Auto-generate code when you create files
- Enforce style rules when you edit components
- Update dependencies when specs change
- Run tests automatically

## Hooks We Created

### 1. on-generate-component.yaml

**Trigger**: When a new React component file is created

**Action**: Auto-generate component skeleton with:
- TypeScript interface for props
- Proper imports
- JSDoc comments
- Export statement

**Example**:
```yaml
name: Generate Component Skeleton
trigger: file_created
pattern: "components/**/*.tsx"
action: |
  Generate a React component with:
  - Props interface
  - TypeScript types
  - Proper exports
  - Follow ui-style.md guidelines
```

**Result**: Consistent component structure across the project.

---

### 2. on-spec-update.yaml

**Trigger**: When a spec file in `.kiro/specs/` is modified

**Action**:
- Re-analyze dependencies
- Update affected files
- Check for breaking changes
- Suggest implementation tasks

**Example**:
```yaml
name: Spec Update Handler
trigger: file_modified
pattern: ".kiro/specs/**/*.md"
action: |
  1. Parse updated spec
  2. Identify affected files
  3. Check for breaking changes
  4. Suggest updates
  5. Update task list
```

**Result**: Specs and code stay in sync automatically.

---

### 3. on-ui-change.yaml

**Trigger**: When UI component files are modified

**Action**:
- Enforce Kiroween color palette
- Check accessibility compliance
- Validate responsive design
- Ensure animation performance

**Example**:
```yaml
name: UI Style Enforcer
trigger: file_modified
pattern: "components/**/*.tsx"
action: |
  Check against ui-style.md:
  - Color palette compliance
  - Animation performance
  - Accessibility (ARIA labels)
  - Responsive breakpoints
  - Mental health tone
```

**Result**: Consistent, accessible UI throughout the app.

---

## Hook Benefits

### 1. Consistency
Every component follows the same patterns automatically.

### 2. Quality
Style rules are enforced without manual review.

### 3. Speed
Boilerplate code is generated instantly.

### 4. Documentation
Hooks serve as living documentation of your standards.

---

## Creating Custom Hooks

### Basic Structure
```yaml
name: Hook Name
description: What this hook does
trigger: file_created | file_modified | file_deleted
pattern: "glob/pattern/**/*.ext"
action: |
  What Kiro should do when triggered
```

### Example: Auto-Test Generator
```yaml
name: Generate Tests
trigger: file_created
pattern: "ai/**/*.ts"
action: |
  When a new AI module is created:
  1. Generate corresponding test file
  2. Create test cases for exported functions
  3. Add to test suite
  4. Update test coverage report
```

---

## Hook Best Practices

1. **Keep Actions Focused**: One hook, one responsibility
2. **Use Clear Patterns**: Specific glob patterns prevent false triggers
3. **Document Intent**: Explain why the hook exists
4. **Test Hooks**: Verify they work as expected
5. **Version Control**: Track hook changes in git

---

## Real-World Impact

### Before Hooks
- Manual component creation: 5-10 minutes
- Style inconsistencies across files
- Forgotten test files
- Spec-code drift

### After Hooks
- Component creation: 30 seconds
- Automatic style enforcement
- Tests generated automatically
- Specs and code stay synchronized

---

## Advanced Hook Features

### Conditional Actions
```yaml
action: |
  if file contains "export function":
    generate test file
  if file contains "useState":
    check for proper cleanup
```

### Multi-Step Workflows
```yaml
action: |
  1. Generate component
  2. Create test file
  3. Update index.ts
  4. Add to Storybook
  5. Update documentation
```

### Context-Aware Generation
```yaml
action: |
  Read steering/ui-style.md
  Apply Kiroween theme colors
  Follow mental health tone guidelines
  Generate component with context
```

---

## Conclusion

Hooks transformed our development workflow by:
- Automating repetitive tasks
- Enforcing quality standards
- Maintaining consistency
- Accelerating development

They're like having a senior developer reviewing every change and applying best practices automatically.

---

**Kiroween 2024 - Automated with Kiro Hooks** 🎃
