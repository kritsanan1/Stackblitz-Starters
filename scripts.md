
# Scripts Documentation

## Available npm Scripts

| Script | Description | Parameters | Example | Troubleshooting |
|--------|-------------|------------|---------|-----------------|
| `dev` | Starts development server with hot reload | None | `npm run dev` | **Port in use:** Kill process on 5000, **Slow startup:** Clear node_modules and reinstall |
| `build` | Creates production build in `dist/` directory | None | `npm run build` | **TypeScript errors:** Run `npm run type-check` first, **Memory issues:** Increase Node heap size |
| `preview` | Serves production build locally for testing | `--port <number>` | `npm run preview --port 3000` | **Build not found:** Run `npm run build` first |
| `lint` | Runs ESLint code quality checks | `--fix` for auto-fix | `npm run lint --fix` | **Parse errors:** Check ESLint config, **Rule conflicts:** Update .eslintrc |
| `type-check` | Validates TypeScript types without building | None | `npm run type-check` | **Type errors:** Check tsconfig.json, **Memory issues:** Restart TypeScript service |
| `format` | Formats code using Prettier | None | `npm run format` | **Config conflicts:** Check .prettierrc settings |
| `test` | Runs test suite (when implemented) | `--watch` for watch mode | `npm run test --watch` | **Tests failing:** Check test environment setup |
| `test:coverage` | Runs tests with coverage report | None | `npm run test:coverage` | **Low coverage:** Add missing test cases |
| `analyze` | Analyzes bundle size and dependencies | None | `npm run analyze` | **Bundle too large:** Use dynamic imports |
| `clean` | Removes build artifacts and cache | None | `npm run clean` | **Permission errors:** Check file ownership |

## Development Scripts

### Starting Development Server

```bash
# Standard development mode
npm run dev

# Expected output:
# VITE v7.0.6  ready in 311 ms
# ➜  Local:   http://localhost:5000/
# ➜  Network: http://172.31.100.34:5000/

# Common flags:
npm run dev -- --host 0.0.0.0  # Expose to network
npm run dev -- --port 3000     # Use different port
```

### Building for Production

```bash
# Create optimized production build
npm run build

# Expected output:
# vite v7.0.6 building for production...
# ✓ 34 modules transformed.
# dist/index.html                  0.46 kB │ gzip:  0.30 kB
# dist/assets/index-abc123.css     8.15 kB │ gzip:  2.34 kB
# dist/assets/index-def456.js    142.48 kB │ gzip: 45.67 kB

# Troubleshooting build issues:
npm run clean && npm run build  # Clean build
```

### Code Quality Scripts

```bash
# Run linting with auto-fix
npm run lint --fix

# Check TypeScript types
npm run type-check

# Format all code files
npm run format

# Run all quality checks
npm run lint && npm run type-check && npm run format
```

## Production Scripts

### Preview Production Build

```bash
# Serve production build locally
npm run preview

# Expected output:
# ➜  Local:   http://localhost:4173/
# ➜  Network: use --host to expose

# Test production build before deployment
npm run build && npm run preview
```

### Deployment Scripts

```bash
# Build and prepare for deployment
npm run build

# No additional deployment script needed for Replit
# Use Replit "Deploy" button after successful build
```

## Debugging Scripts

### Bundle Analysis

```bash
# Analyze bundle size and composition
npm run analyze

# Output: Opens interactive bundle analyzer
# Identifies large dependencies and optimization opportunities
```

### Performance Monitoring

```bash
# Development with performance monitoring
npm run dev -- --debug

# Production bundle analysis
npm run build -- --analyze
```

## Common Script Combinations

### Full Development Workflow

```bash
# Setup new development session
npm install                    # Install dependencies
npm run type-check            # Verify TypeScript
npm run lint                  # Check code quality
npm run dev                   # Start development
```

### Pre-deployment Checklist

```bash
# Production readiness check
npm run lint                  # Code quality
npm run type-check           # Type safety
npm run build                # Production build
npm run preview              # Test build locally
```

### Troubleshooting Workflow

```bash
# Reset development environment
npm run clean                 # Clear cache
rm -rf node_modules          # Remove dependencies
npm install                  # Reinstall fresh
npm run dev                  # Restart development
```

## Script Error Solutions

### Common Development Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `EADDRINUSE: port 5000` | Port already in use | Kill process: `lsof -ti:5000 \| xargs kill -9` |
| `Module not found` | Missing dependency | Run `npm install [package]` |
| `TypeScript error TS2307` | Type definitions missing | Install `@types/[package]` |
| `ESLint parsing error` | Configuration issue | Check `.eslintrc` syntax |
| `Vite build failed` | Import/export errors | Check dynamic import syntax |

### Memory and Performance Issues

```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Environment-Specific Scripts

```bash
# Development with specific environment
NODE_ENV=development npm run dev

# Production build with staging config
NODE_ENV=staging npm run build

# Debug mode with verbose logging
DEBUG=true npm run dev
```

## Custom Script Extensions

### Adding New Scripts

Edit `package.json` scripts section:

```json
{
  "scripts": {
    "custom:script": "command --flags",
    "db:reset": "supabase db reset",
    "db:migrate": "supabase migration up"
  }
}
```

### Script Dependencies

Some scripts have prerequisites:

```bash
# build requires type-check to pass
npm run type-check && npm run build

# preview requires build to exist
npm run build && npm run preview
```

---

**Note:** All scripts are configured for the Replit environment and optimized for the project's TypeScript + React + Vite stack.
