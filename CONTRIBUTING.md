# Contributing to Polish UI System

Thank you for your interest in contributing to Polish UI System!

## Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/polish-ui.git`
3. Install dependencies: `npm install`
4. Run the development server: `npm run dev`

## Commit Convention

We follow a simple commit message convention:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Examples

```
feat: add Checkbox component
fix: correct Button loading state animation
docs: update README with new component examples
style: format code with prettier
```

## Development Guidelines

1. **Follow the existing code style** - Use TypeScript, CSS Modules, and the existing component patterns
2. **Keep components focused** - Each component should have a single responsibility
3. **Use design tokens** - Always use CSS variables from `tokens.css` and `theme.css`
4. **Ensure accessibility** - Include proper ARIA attributes and keyboard navigation
5. **Export via index files** - All components should be exported through `index.ts`

## Component Structure

When adding a new component, follow this structure:

```
ComponentName/
  ComponentName.tsx
  ComponentName.module.css
  index.ts
```

## Testing

Before submitting a PR:

1. Ensure the project builds: `npm run build`
2. Test your changes in the demo page (`/demo`)
3. Check for linting errors: `npm run lint`

## Pull Request Process

1. Create a branch from `main`: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Commit using the convention above
4. Push to your fork
5. Create a Pull Request with a clear description

## Questions?

Open an issue if you have questions or need clarification on anything.

