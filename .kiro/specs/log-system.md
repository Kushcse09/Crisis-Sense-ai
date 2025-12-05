# Daily Check-In Log System Specification

## Purpose
The Log System enables users to record daily wellbeing metrics through an intuitive form interface. It stores data locally and provides the foundation for all AI predictions.

## Components

### CheckInForm
Interactive form with sliders and text input for capturing daily metrics.

### Log Page
Container page that handles form submission and navigation.

## Models

### Form Data
```typescript
{
  mood: number; // 1-10
  sleepHours: number; // 0-12
  workHours: number; // 0-16
  anxietyScore: number; // 1-10
  socialActivity: number; // 1-10
  notes: string; // Optional text
}
```

### Stored Log
```typescript
{
  id: string; // Generated
  timestamp: Date; // Auto-generated
  ...formData
}
```

## Algorithms

### ID Generation
```
id = 'log_' + timestamp + '_' + random(9)
```

### Data Validation
- All numeric fields: Required, within range
- Notes: Optional, max 500 characters
- Timestamp: Auto-generated, immutable

### Storage Strategy
- Use localStorage for client-side persistence
- JSON serialization
- Date objects converted to ISO strings
- Append-only (no updates to existing logs)

## Flows

### Check-In Flow
1. User navigates to /log
2. Form renders with default values
3. User adjusts sliders and enters notes
4. User submits form
5. Validate input data
6. Generate ID and timestamp
7. Save to localStorage
8. Show success message
9. Navigate to dashboard

### Data Persistence Flow
1. Load existing logs from localStorage
2. Parse JSON and convert dates
3. Append new log to array
4. Serialize to JSON
5. Save back to localStorage

## API Schema

### addLog(data): CrisisLog
```typescript
Input: {
  mood, sleepHours, workHours,
  anxietyScore, socialActivity, notes
}
Output: Complete CrisisLog with id and timestamp
```

### loadLogs(): CrisisLog[]
```typescript
Returns: Array of all stored logs, sorted by timestamp
```

### saveLogs(logs): void
```typescript
Input: Complete logs array
Effect: Overwrites localStorage
```

## Form Fields

### Mood Slider
- Range: 1-10
- Default: 5
- Label: "Mood (1-10)"
- Color: Neon Pink

### Sleep Hours Slider
- Range: 0-12
- Step: 0.5
- Default: 7
- Label: "Sleep Hours"
- Color: Neon Blue

### Work Hours Slider
- Range: 0-16
- Step: 0.5
- Default: 8
- Label: "Work Hours"
- Color: Neon Purple

### Anxiety Slider
- Range: 1-10
- Default: 5
- Label: "Anxiety Level (1-10)"
- Color: Danger Red

### Social Activity Slider
- Range: 1-10
- Default: 5
- Label: "Social Activity (1-10)"
- Color: Neon Green

### Notes Textarea
- Optional
- Placeholder: "How are you feeling today?"
- Rows: 4
- Max length: 500

## Error Cases

### Validation Failure
- Missing required fields: Show error message
- Out of range: Clamp to valid range

### Storage Failure
- localStorage full: Alert user, suggest export
- localStorage disabled: Show warning, use session storage

### Submission Failure
- Network error: N/A (client-side only)
- Invalid data: Prevent submission, highlight errors

## Test Cases

### Test 1: Successful Submission
```typescript
Input: All fields filled correctly
Expected: Log saved, navigate to dashboard
```

### Test 2: Default Values
```typescript
Action: Submit without changes
Expected: Log with default values saved
```

### Test 3: Notes Optional
```typescript
Input: All sliders, empty notes
Expected: Log saved with empty notes string
```

### Test 4: Multiple Submissions
```typescript
Action: Submit 5 logs in sequence
Expected: 5 unique logs with different timestamps
```

## UI/UX Considerations

### Visual Feedback
- Real-time slider value display
- Color-coded sliders matching theme
- Smooth animations on interaction
- Glow effects on focus

### Accessibility
- Keyboard navigation for all sliders
- ARIA labels for screen readers
- High contrast mode support
- Touch-friendly on mobile

### User Guidance
- Helpful placeholder text
- Tip box with usage suggestions
- Clear submit button
- Success confirmation

## Data Privacy
- All data stored locally
- No server transmission
- User controls all data
- Export/delete functionality (future)
