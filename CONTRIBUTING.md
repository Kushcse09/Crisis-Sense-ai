# Contributing to CrisisSense AI

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Remember this addresses sensitive mental health topics
- Prioritize user safety and privacy

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Make your changes
5. Test thoroughly
6. Submit a pull request

## Code Style

Follow the guidelines in `.kiro/steering/`:
- [Code Style Guide](/.kiro/steering/code-style.md)
- [UI Style Guide](/.kiro/steering/ui-style.md)
- [Product Style Guide](/.kiro/steering/product-style.md)

### Key Principles
- **TypeScript**: Strict mode, explicit types
- **Pure Functions**: No side effects in AI modules
- **Modular**: One component per file
- **Accessible**: WCAG AA compliance
- **Empathetic**: Supportive language, never judgmental

## Testing

Before submitting:
```bash
npm run typecheck  # Type checking
npm run lint       # Linting
npm run build      # Production build
```

## Pull Request Process

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes following code style
3. Update documentation if needed
4. Test your changes thoroughly
5. Commit with clear messages
6. Push and create a pull request

### PR Guidelines
- Clear title and description
- Reference any related issues
- Include screenshots for UI changes
- Explain the problem and solution
- Keep PRs focused and atomic

## Areas for Contribution

### High Priority
- Real blockchain integration
- Enhanced AI models
- Accessibility improvements
- Mobile responsiveness
- Performance optimization

### Medium Priority
- Data export/import
- User authentication
- Server-side sync
- Additional visualizations
- Internationalization

### Documentation
- API documentation
- User guides
- Video tutorials
- Translation

## Reporting Issues

When reporting bugs:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser/environment details
- Screenshots if applicable

## Feature Requests

When suggesting features:
- Clear use case
- Expected behavior
- Why it's valuable
- Potential implementation approach

## Privacy & Ethics

When contributing:
- Never compromise user privacy
- Maintain local-first architecture
- Include appropriate disclaimers
- Follow ethical AI principles
- Prioritize user safety

## Questions?

Open an issue with the "question" label or reach out to maintainers.

Thank you for contributing to mental health awareness!
