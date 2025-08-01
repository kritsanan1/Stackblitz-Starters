
# TourDerWang - Travel & Tourism Platform

A modern web application built with React, TypeScript, and Supabase, providing comprehensive travel and tourism services including business directory, community features, cultural content, and interactive mapping.

## 🚀 Technical Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + Custom Components
- **Backend:** Supabase (Database, Authentication, Real-time)
- **Routing:** React Router DOM v6
- **Build Tool:** Vite 7.x
- **Code Quality:** ESLint + Prettier
- **Deployment:** Replit Platform

## 📋 Prerequisites

- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher
- **Supabase Account:** For backend services
- **Modern Browser:** Chrome, Firefox, Safari, or Edge

## 🔧 Environment Setup

### Required Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Supabase Configuration
VITE_PUBLIC_SUPABASE_URL=your_supabase_project_url
VITE_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Application Configuration
VITE_APP_NAME=TourDerWang
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=http://localhost:5000

# Development Settings
VITE_DEV_MODE=true
VITE_DEBUG_LOGS=true
```

### Environment Variable Descriptions

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `VITE_PUBLIC_SUPABASE_URL` | Supabase project URL from dashboard | `https://xxx.supabase.co` | ✅ |
| `VITE_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous public key | `eyJhbGciOiJIUzI1NiIs...` | ✅ |
| `VITE_APP_NAME` | Application display name | `TourDerWang` | ❌ |
| `VITE_APP_VERSION` | Current application version | `1.0.0` | ❌ |

## 🚀 Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
# Add your Supabase credentials to .env
```

### 3. Database Setup

```bash
# Apply database schema (if using local Supabase)
npm run db:reset

# Run migrations
npm run db:migrate
```

### 4. Start Development Server

```bash
# Start development server
npm run dev

# Application will be available at:
# Local: http://localhost:5000
# Network: http://0.0.0.0:5000
```

## 🛠️ Development Guidelines

### Code Style Standards

- **TypeScript:** Strict mode enabled, explicit typing required
- **Components:** Functional components with hooks
- **Naming:** PascalCase for components, camelCase for functions
- **File Structure:** Feature-based organization
- **Import Order:** External libraries → Internal modules → Relative imports

### Git Workflow

#### Branch Naming Convention
```
[type]/[ticket-number]-[description]

Examples:
feature/TDW-123-user-authentication
bugfix/TDW-456-navbar-mobile-responsive
hotfix/TDW-789-critical-payment-issue
chore/TDW-012-update-dependencies
```

#### Pull Request Template

```markdown
## Changes Made
- [ ] Description of change 1
- [ ] Description of change 2
- [ ] Description of change 3

## Testing Steps
1. Step to reproduce/test
2. Expected behavior
3. Verification criteria

## Screenshots/Videos
[Attach relevant media]

## Review Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass locally
- [ ] No console errors
- [ ] Responsive design verified
- [ ] Accessibility standards met
- [ ] Performance impact assessed
```

### Code Quality Standards

- **Linting:** ESLint with TypeScript rules
- **Formatting:** Prettier with 2-space indentation
- **Testing:** Jest + React Testing Library (when implemented)
- **Type Safety:** No `any` types, strict TypeScript enabled
- **Performance:** Lazy loading for pages, optimized bundle size

## 🚀 Deployment Process

### Replit Deployment

```bash
# Build for production
npm run build

# Deploy to Replit (automatic)
# Click "Deploy" button in Replit interface
```

### Environment Configuration

- **Production URL:** `https://[repl-name].[username].replit.app`
- **Environment:** Production variables auto-configured
- **SSL:** Automatically provided by Replit
- **CDN:** Built-in content delivery network

### Rollback Procedures

1. **Via Replit Dashboard:**
   - Navigate to Deployments tab
   - Select previous version
   - Click "Rollback"

2. **Emergency Protocol:**
   - Contact team lead immediately
   - Document issue in incident log
   - Communicate to stakeholders

## 🔒 Security Considerations

- **API Keys:** Stored in Replit Secrets (never in code)
- **Authentication:** Supabase JWT with automatic refresh
- **HTTPS:** Enforced in production
- **CORS:** Configured for specific domains only
- **Input Validation:** Client and server-side validation

## 🐛 Troubleshooting

### Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| "Module not found" | Missing dependency | Run `npm install` |
| "Supabase connection failed" | Invalid credentials | Check `.env` variables |
| "Build fails" | TypeScript errors | Run `npm run type-check` |
| "Page not loading" | Routing issue | Check React Router configuration |

### Performance Optimization

- **Bundle Analysis:** `npm run analyze`
- **Lighthouse Audit:** Built-in Replit tools
- **Image Optimization:** Use WebP format, lazy loading
- **Code Splitting:** Dynamic imports for large components

## 📊 Monitoring & Analytics

- **Error Tracking:** Browser console monitoring
- **Performance:** Replit built-in metrics
- **User Analytics:** (To be implemented)
- **Health Checks:** Automatic endpoint monitoring

## 🤝 Contributing

1. Fork the repository
2. Create feature branch following naming convention
3. Implement changes with tests
4. Submit pull request with template
5. Address review feedback
6. Merge after approval

## 📞 Support

- **Team Lead:** [Contact Information]
- **Technical Issues:** Create GitHub issue
- **Deployment Problems:** Check Replit status page
- **Emergency Contact:** [Emergency procedure]

## 📄 License

[License Information]

---

**Last Updated:** January 2025  
**Version:** 1.0.0  
**Maintainers:** Development Team
