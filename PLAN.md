# Next.js Migration Plan - 1-Stop Software Solution Services

## Project Overview
Migrate existing React + Vite portfolio to Next.js 15 (App Router) with industrial best practices for an open-source project.

---

## Phase 1: Project Setup & Foundation

### 1.1 Initialize Next.js Project
```bash
cd nextjs-app
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
```

### 1.2 Core Configuration
- **TypeScript**: Strict mode enabled, path aliases configured
- **Tailwind CSS**: Custom theme, component-aware class organization
- **ESLint**: Next.js + TypeScript + React + A11y rules
- **Prettier**: Code formatting with 2-space indentation, 100 char line limit
- **Git**: Initialize repo with conventional commits setup

### 1.3 Development Tools
- **Husky + lint-staged**: Pre-commit hooks for code quality
- **Commitlint**: Conventional commit enforcement
- **changesets**: Version management for open source
- **Storybook** (optional): Component development and documentation

---

## Phase 2: Folder Structure Design

```
nextjs-app/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # CI/CD pipeline
│   │   ├── dependabot.yml      # Dependency updates
│   │   └── release.yml         # Automated releases
│   └── ISSUE_TEMPLATE/        # Issue templates
├── public/
│   ├── images/                 # Optimized images
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (marketing)/        # Marketing routes group
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── contact/
│   │   │   │   └── page.tsx
│   │   │   ├── process/
│   │   │   │   └── page.tsx
│   │   │   ├── services/
│   │   │   │   └── page.tsx
│   │   │   ├── team/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── layout.tsx      # Marketing layout
│   │   │   └── page.tsx        # Home page
│   │   ├── api/                # API routes (future)
│   │   ├── layout.tsx          # Root layout
│   │   ├── globals.css         # Global styles
│   │   └── sitemap.ts          # SEO sitemap
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   ├── layout/             # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileNav.tsx
│   │   ├── sections/           # Page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── ValueProp.tsx
│   │   │   ├── PricingCards.tsx
│   │   │   └── TeamGrid.tsx
│   │   └── shared/             # Shared components
│   │       ├── ImageWithFallback.tsx
│   │       └── ThemeToggle.tsx
│   ├── lib/
│   │   ├── utils.ts            # Utility functions (cn)
│   │   ├── constants.ts        # App constants
│   │   └── validations.ts      # Zod schemas
│   ├── data/
│   │   ├── team.ts             # Team member data
│   │   ├── pricing.ts          # Pricing plans
│   │   └── faq.ts              # FAQ data
│   ├── hooks/
│   │   ├── use-mobile.ts       # Mobile detection
│   │   └── use-scroll.ts       # Scroll effects
│   ├── types/
│   │   ├── team.ts             # Team types
│   │   └── index.ts            # Shared types
│   ├── config/
│   │   └── site.ts             # Site metadata
│   └── styles/
│       └── globals.css         # Tailwind directives
├── docs/                       # Documentation
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   └── CONTRIBUTING.md
├── tests/                      # E2E and integration tests
├── .eslintrc.json
├── .prettierrc
├── next.config.ts
├── package.json
├── tsconfig.json
├── LICENSE
├── README.md
└── CHANGELOG.md
```

---

## Phase 3: UI Component Setup

### 3.1 Install shadcn/ui
```bash
npx shadcn@latest init
```
Configure with:
- Style: Default
- Base color: Slate
- CSS variables: Yes

### 3.2 Migrate Core Components
- **Button** - Keep existing variants
- **Card** - For pricing and team cards
- **Navigation Menu** - Replace react-router-dom
- **Dialog** - For contact modal (if needed)
- **Accordion** - FAQ section
- **Badge** - Pricing highlights

### 3.3 Create Custom Components
- **Navbar** - Server component with mobile support
- **Footer** - Server component with current year
- **HeroSection** - Landing page hero
- **FeatureCard** - Value proposition cards
- **PricingCard** - Pricing with tier comparisons
- **TeamCard** - Team member with link to profile

---

## Phase 4: Routing Migration (React Router → App Router)

### 4.1 Page Structure
| React Route | Next.js App Route |
|-------------|-------------------|
| `/` | `app/(marketing)/page.tsx` |
| `/about` | `app/(marketing)/about/page.tsx` |
| `/services` | `app/(marketing)/services/page.tsx` |
| `/process` | `app/(marketing)/process/page.tsx` |
| `/contact` | `app/(marketing)/contact/page.tsx` |
| `/team/:id` | `app/(marketing)/team/[id]/page.tsx` |

### 4.2 Route Groups
- `(marketing)` - Group for public pages with shared layout
- Future: `(dashboard)` - Client portal (auth required)
- Future: `(admin)` - Admin panel

### 4.3 Data Fetching
- Use **Server Components** by default for SEO
- Use **Client Components** for interactivity (forms, modals)
- Static data: Import directly or use `generateStaticParams()`
- Dynamic data: Future API routes with caching

---

## Phase 5: Content & Assets Migration

### 5.1 Image Optimization
- Convert external images to `next/image`
- Add placeholder blur effects
- Implement responsive sizing
- Use `next/og` for Open Graph images

### 5.2 Content Strategy
- Extract hardcoded text to data files (`data/`)
- Implement MDX for blog posts (future)
- Create reusable content components

---

## Phase 6: SEO & Performance

### 6.1 Metadata API
```typescript
export const metadata: Metadata = {
  title: '1-Stop Software Solution Services',
  description: 'Lean, Fast, Direct - Custom software development',
  openGraph: {
    title: '1-Stop Software Solution Services',
    description: 'Direct access to developers, transparent pricing',
    url: 'https://1stopsoftwaresolution.com',
    siteName: '1-Stop Software',
    images: ['/og-image.png'],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '1-Stop Software Solution Services',
    description: 'Lean, Fast, Direct',
    images: ['/og-image.png'],
  },
};
```

### 6.2 Performance Targets
- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Bundle Size**: < 200KB gzipped (first load)
- **TTI**: < 3.5s

### 6.3 Optimization Techniques
- Static generation for all pages
- Font optimization with `next/font`
- Image lazy loading
- Code splitting automatic with App Router
- Preconnect to external domains

---

## Phase 7: Testing Setup

### 7.1 Unit Testing
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```
- Test component rendering
- Test hooks
- Mock external dependencies

### 7.2 E2E Testing
```bash
npm install -D @playwright/test
```
- Test critical user flows
- Cross-browser testing
- Visual regression testing

### 7.3 Accessibility Testing
- Automated: `axe-core` integration
- Manual: Keyboard navigation check
- Tool: pa11y CI

---

## Phase 8: Open Source Best Practices

### 8.1 Documentation
- **README.md**: Project description, features, getting started
- **CONTRIBUTING.md**: How to contribute, code of conduct
- **LICENSE**: MIT License
- **CODE_OF_CONDUCT.md**: Community guidelines
- **ARCHITECTURE.md**: Technical decisions
- **DEPLOYMENT.md**: Deployment guide

### 8.2 Version Management
- Use **Changesets** for versioning
- Semantic versioning (MAJOR.MINOR.PATCH)
- Automatic CHANGELOG generation
- GitHub releases for each version

### 8.3 CI/CD Pipeline
```yaml
# .github/workflows/ci.yml
- Linting (ESLint + Prettier)
- Type checking (tsc)
- Unit tests (Vitest)
- E2E tests (Playwright)
- Build verification
```

### 8.4 Security
- **Dependabot**: Automated dependency updates
- **CodeQL**: Static analysis
- **Secret scanning**: GitHub built-in
- **CSP headers**: Content Security Policy

---

## Phase 9: Deployment Strategy

### 9.1 Platform Options
- **Vercel** (Recommended): Zero-config Next.js hosting
- **Netlify**: Alternative with preview deployments
- **AWS Amplify**: For enterprise clients

### 9.2 Environment Variables
```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://1stopsoftwaresolution.com
NEXT_PUBLIC_ANALYTICS_ID=G-XXXXXXXXXX
```

### 9.3 Pre-deployment Checklist
- [ ] All tests passing
- [ ] Lighthouse audit: 90+ scores
- [ ] Accessibility audit: No critical issues
- [ ] SEO metadata complete
- [ ] Sitemap generated
- [ ] Robots.txt configured
- [ ] Analytics integrated
- [ ] Error monitoring (Sentry)

---

## Phase 10: Migration Execution

### 10.1 Step-by-Step Migration Order

**Week 1: Foundation**
1. Initialize Next.js project
2. Configure ESLint, Prettier, Husky
3. Install and configure shadcn/ui
4. Set up folder structure
5. Create root layout and basic pages

**Week 2: Components**
1. Migrate UI components (button, card, etc.)
2. Create layout components (Navbar, Footer)
3. Build section components (Hero, Features)
4. Implement mobile navigation

**Week 3: Pages**
1. Home page (index.tsx → page.tsx)
2. About page
3. Services page
4. Process page
5. Contact page

**Week 4: Advanced Features**
1. Dynamic routes (team/[id])
2. Image optimization
3. SEO metadata
4. Performance optimization

**Week 5: Testing & Deployment**
1. Write unit tests
2. Set up E2E tests
3. Configure CI/CD
4. Deploy to preview environment
5. Production deployment

---

## Coding Standards & Best Practices

### TypeScript Guidelines
- Enable strict mode (`strict: true`)
- Use interfaces for public APIs, types for internal
- Avoid `any` - use `unknown` with type guards
- Prefer `const` assertions for literal types
- Use utility types (`Pick`, `Omit`, `Partial`)

### React Component Patterns
```typescript
// ✅ Good: Server component by default
export default function Page() {
  return <div>Content</div>;
}

// ✅ Good: Client component for interactivity
'use client';
export default function InteractiveComponent() {
  const [state, setState] = useState();
  return <div>{state}</div>;
}
```

### Naming Conventions
- Files: `kebab-case.tsx` (components), `PascalCase.tsx` (pages)
- Components: `PascalCase`
- Functions/variables: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Types/interfaces: `PascalCase`

### Import Order
```typescript
// 1. External libraries
import React from 'react';
import Link from 'next/link';

// 2. Internal modules
import { Button } from '@/components/ui/button';

// 3. Type imports
import type { Metadata } from 'next';
```

### Error Handling
```typescript
// Use error boundaries for pages
export default function Error({ error, reset }: ErrorProps) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

### Accessibility (WCAG 2.1 AA)
- Semantic HTML (nav, main, footer, article)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators visible
- Color contrast ratio 4.5:1 minimum
- Alt text for all images
- Form labels and error messages

---

## Success Metrics

### Technical Metrics
- ✅ Lighthouse scores: Performance 95+, SEO 100, Accessibility 95+
- ✅ Build time: < 2 minutes
- ✅ First Contentful Paint: < 1.5s
- ✅ Time to Interactive: < 3.5s
- ✅ Bundle size: < 200KB (first load)
- ✅ Test coverage: > 80%

### Business Metrics
- ✅ Core pages indexed by Google
- ✅ Mobile responsiveness score: 100
- ✅ Zero accessibility critical errors
- ✅ Fast page loads (3G: < 5s)

---

## Future Enhancements

### Post-Migration Roadmap
1. **Internationalization (i18n)**: Multi-language support
2. **Blog**: MDX-based content management
3. **Client Portal**: Authentication-protected dashboard
4. **API**: Backend with Next.js API routes
5. **CMS Integration**: Content management for non-technical users
6. **Monitoring**: Real user monitoring (RUM)
7. **Analytics**: Privacy-first analytics (Plausible)
8. **Chat Widget**: Direct contact integration

---

## Review Checklist

Before proceeding with implementation:

- [ ] Review folder structure and approve
- [ ] Confirm tech stack choices
- [ ] Validate timeline and phases
- [ ] Approve coding standards
- [ ] Set up remote repository access
- [ ] Configure team collaboration tools
- [ ] Define deployment environment

---

**Document Version**: 1.0
**Last Updated**: 2025-12-26
**Maintained By**: Solution Architect
