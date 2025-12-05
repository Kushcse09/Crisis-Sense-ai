# Product Style Guidelines

## Core Principles

### 1. Accessibility First
Every feature must be usable by everyone, regardless of ability or circumstance.

**Implementation:**
- WCAG AA compliance minimum
- Keyboard navigation for all interactions
- Screen reader friendly labels
- High contrast mode support
- Clear error messages
- Alternative text for visual elements

### 2. Low Cognitive Load
Users may be experiencing stress or crisis. Keep interactions simple.

**Implementation:**
- One primary action per screen
- Progressive disclosure of complexity
- Clear visual hierarchy
- Minimal form fields
- Sensible defaults
- Undo/redo where possible

### 3. Empathetic Tone
Language should be supportive, never judgmental or alarming.

**Good Examples:**
- ✅ "Your wellbeing appears stable"
- ✅ "Consider taking a break today"
- ✅ "We noticed some changes in your patterns"

**Bad Examples:**
- ❌ "You are in crisis"
- ❌ "Your mental health is deteriorating"
- ❌ "Warning: Burnout imminent"

## User Experience

### Onboarding
- Clear value proposition on landing page
- No account required to start
- First check-in takes < 2 minutes
- Immediate feedback after first log

### Daily Check-In
- Quick to complete (< 3 minutes)
- Visual sliders (not text input)
- Optional notes field
- Save progress automatically
- Confirmation on submission

### Dashboard
- Most important info above fold
- Color-coded risk levels
- Actionable recommendations
- Easy navigation to other features
- Export/share options (future)

### Crisis Handling
- High risk triggers supportive messaging
- Provide crisis helpline resources
- Suggest professional help
- Never replace professional care
- Clear disclaimers

## Content Guidelines

### Tone of Voice
- **Warm**: Friendly and approachable
- **Clear**: Simple language, no jargon
- **Supportive**: Encouraging, not prescriptive
- **Honest**: Transparent about limitations

### Writing Style
- Use "you" and "your" (personal)
- Active voice preferred
- Short sentences
- Bullet points for lists
- Avoid medical terminology

### Microcopy

#### Button Labels
- ✅ "Start Daily Check-In"
- ✅ "View My Dashboard"
- ✅ "Save Snapshot"
- ❌ "Submit Form"
- ❌ "Execute"

#### Empty States
- ✅ "No data yet. Start logging to see your forecast."
- ❌ "No records found."

#### Error Messages
- ✅ "We couldn't save your check-in. Please try again."
- ❌ "Error 500: Internal server error."

## Privacy & Ethics

### Data Handling
- All data stored locally by default
- User controls all their data
- Clear privacy policy
- No tracking without consent
- Encryption for sensitive data

### Ethical AI
- Transparent about how predictions work
- Show confidence levels
- Explain recommendations
- Never claim medical accuracy
- Encourage professional help

### Disclaimers
Always include:
- "This tool is for awareness, not diagnosis"
- "Seek professional help for crisis situations"
- "Crisis helpline: [number]"

## Feature Priorities

### Must Have
1. Daily check-in form
2. Crisis prediction
3. 7-day forecast
4. Actionable recommendations
5. Data privacy

### Should Have
1. AR visualization
2. Blockchain snapshots
3. Historical trends
4. Anomaly detection
5. Export data

### Nice to Have
1. Social features
2. Professional integration
3. Wearable sync
4. Customizable thresholds
5. Multi-language support

## Success Metrics

### User Engagement
- Daily check-in completion rate
- Return user rate (7-day, 30-day)
- Time to first check-in
- Dashboard views per session

### User Satisfaction
- Perceived usefulness (survey)
- Recommendation likelihood (NPS)
- Feature usage patterns
- Support ticket volume

### Impact Metrics
- Early intervention rate
- Professional help seeking
- User-reported wellbeing improvement
- Crisis prevention (self-reported)

## Accessibility Checklist

### Visual
- [ ] Color contrast >= 4.5:1
- [ ] Text resizable to 200%
- [ ] No information by color alone
- [ ] Focus indicators visible
- [ ] Animations can be disabled

### Auditory
- [ ] No audio-only information
- [ ] Captions for videos
- [ ] Visual alternatives for sounds

### Motor
- [ ] Keyboard accessible
- [ ] Large touch targets (44x44px)
- [ ] No time limits on interactions
- [ ] Undo/redo available

### Cognitive
- [ ] Clear navigation
- [ ] Consistent layout
- [ ] Simple language
- [ ] Error prevention
- [ ] Helpful error messages

## Crisis Resources

### Always Display
Include crisis helpline information on:
- High risk predictions
- Dashboard footer
- About/Help pages

### Example Resources
```
National Suicide Prevention Lifeline: 988
Crisis Text Line: Text HOME to 741741
International Association for Suicide Prevention: iasp.info
```

## Localization Considerations

### Language
- Support multiple languages
- Right-to-left (RTL) layouts
- Cultural sensitivity in messaging
- Local crisis resources

### Cultural Adaptation
- Mental health stigma varies
- Privacy expectations differ
- Color meanings vary
- Emoji interpretation differs

## Mobile Experience

### Responsive Design
- Mobile-first approach
- Touch-friendly controls
- Readable without zooming
- Fast loading times

### Progressive Web App
- Installable on home screen
- Offline functionality
- Push notifications (opt-in)
- Native-like experience

## Future Vision

### Phase 2: Enhanced Intelligence
- Machine learning models
- Personalized thresholds
- Predictive interventions
- Pattern recognition

### Phase 3: Connected Care
- Share with therapist (opt-in)
- Integration with EHR systems
- Telehealth connections
- Support group features

### Phase 4: Holistic Wellbeing
- Wearable device integration
- Environmental factors
- Social support network
- Lifestyle recommendations
