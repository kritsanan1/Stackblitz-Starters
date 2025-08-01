
# Contributing to TourDerWang

Thank you for your interest in contributing to TourDerWang! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- Git knowledge
- Familiarity with React, TypeScript, and Tailwind CSS
- Supabase account for database testing

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/tourderwang.git`
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env` and configure
5. Start development server: `npm run dev`

## 📋 Code of Conduct

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Expected Behavior
- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior
- Harassment, intimidation, or discrimination
- Trolling, insulting comments, or personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct inappropriate in a professional setting

## 🛠️ Development Guidelines

### Code Style
- **TypeScript**: Strict mode, explicit typing required
- **React**: Functional components with hooks
- **Styling**: Tailwind CSS classes, component-based styles
- **Naming**: PascalCase for components, camelCase for functions
- **Files**: Kebab-case for file names

### Code Quality Standards
```bash
# Before committing, ensure:
npm run lint          # No linting errors
npm run type-check    # No TypeScript errors
npm run format        # Code is properly formatted
npm run test          # All tests pass (when available)
```

### Component Guidelines
```typescript
// ✅ Good: Functional component with TypeScript
interface Props {
  title: string;
  onAction?: () => void;
}

export const MyComponent: React.FC<Props> = ({ title, onAction }) => {
  const [state, setState] = useState<boolean>(false);
  
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold">{title}</h2>
      {onAction && (
        <button onClick={onAction} className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">
          Action
        </button>
      )}
    </div>
  );
};
```

## 🎯 Contributing Process

### 1. Choose an Issue
- Browse [open issues](../../issues)
- Look for `good first issue` or `help wanted` labels
- Comment on the issue to express interest
- Wait for assignment before starting work

### 2. Create a Branch
```bash
# Branch naming convention: [type]/[ticket-number]-[description]
git checkout -b feature/123-add-business-search
git checkout -b bugfix/456-fix-mobile-navbar
git checkout -b hotfix/789-critical-auth-issue
```

### 3. Make Changes
- Follow the code style guidelines
- Write clear, concise commit messages
- Include tests for new functionality
- Update documentation as needed

### 4. Test Your Changes
```bash
# Run full test suite
npm run lint
npm run type-check
npm run build
npm run preview  # Test production build

# Manual testing
# - Test on different screen sizes
# - Verify accessibility
# - Check browser console for errors
```

### 5. Submit Pull Request
- Use the PR template
- Provide clear description of changes
- Include screenshots for UI changes
- Link related issues
- Request review from maintainers

## 🧪 Testing Guidelines

### Manual Testing Checklist
- [ ] Functionality works as expected
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] No console errors or warnings
- [ ] Accessibility (keyboard navigation, screen readers)
- [ ] Cross-browser compatibility
- [ ] Performance (no significant slowdowns)

### Writing Tests (Future Implementation)
```typescript
// Example test structure
describe('BusinessCard Component', () => {
  it('should display business name', () => {
    // Test implementation
  });
  
  it('should handle click events', () => {
    // Test implementation
  });
});
```

## 📝 Documentation

### Code Documentation
- Use TypeScript interfaces for clear APIs
- Add JSDoc comments for complex functions
- Include examples in component documentation
- Update README.md for significant changes

### Commit Messages
```bash
# Format: [type]: [description]
feat: add business search functionality
fix: resolve mobile navbar overflow issue
docs: update installation instructions
style: format code with prettier
refactor: simplify authentication logic
test: add unit tests for business service
```

### Pull Request Guidelines
- **Title**: Clear, descriptive summary
- **Description**: Detailed explanation of changes
- **Testing**: Steps to verify the changes
- **Screenshots**: Visual changes documentation
- **Breaking Changes**: Clearly marked and explained

## 🚀 Release Process

### Version Management
- Follow [Semantic Versioning](https://semver.org/)
- Major: Breaking changes
- Minor: New features (backward compatible)
- Patch: Bug fixes (backward compatible)

### Release Steps
1. Code review and approval
2. Merge to main branch
3. Automated testing
4. Version bump and tagging
5. Deployment to production
6. Release notes publication

## 🤝 Community

### Getting Help
- **Discussions**: Use GitHub Discussions for questions
- **Issues**: Report bugs and request features
- **Documentation**: Check existing docs first
- **Code Review**: Be constructive and respectful

### Recognition
Contributors will be:
- Listed in the project README
- Mentioned in release notes
- Invited to join the contributors team

## 📊 Contribution Types

### Code Contributions
- New features
- Bug fixes
- Performance improvements
- Refactoring
- Test coverage

### Non-Code Contributions
- Documentation improvements
- Design and UX feedback
- Translation and localization
- Community support
- Bug reports and feature requests

## 🔒 Security

### Reporting Security Issues
- **DO NOT** open public issues for security vulnerabilities
- Email security concerns to: [security email]
- Include detailed reproduction steps
- Allow reasonable time for fixes before disclosure

### Security Guidelines
- Never commit secrets or API keys
- Use environment variables for configuration
- Follow OWASP security practices
- Validate all user inputs
- Implement proper authentication checks

## 📞 Contact

- **Maintainers**: [@username1, @username2]
- **Community**: [Discord/Slack link]
- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)

---

Thank you for contributing to TourDerWang! Your efforts help make this platform better for everyone. 🎉
