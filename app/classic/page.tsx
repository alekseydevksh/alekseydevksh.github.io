import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource/carlito/400.css';
import '@fontsource/carlito/400-italic.css';
import '@fontsource/carlito/700.css';
import { CV_FILE, person } from '@/content/places';

/**
 * The public CV, word for word and laid out like the original document.
 * After a change here, export the document again and replace the PDF in `public/`.
 */
export const metadata: Metadata = {
  title: `${person.name}, CV`,
  description: `CV of ${person.name}, ${person.role} in Warsaw: experience, projects, skills and education.`,
  alternates: { canonical: '/classic' },
};

export default function Classic() {
  return (
    <main className="cv-page">
      <nav className="cv-bar">
        <Link className="text-link" href="/">Go to the city</Link>
        <a className="sign" href={CV_FILE} download>Download PDF</a>
      </nav>
      <article className="cv">
        <h1>ALIAKSEI DZEUKSH</h1>
        <p className="headline">Senior Frontend Engineer | 14+ Years | React, TypeScript, Next.js | Frontend Architecture, AI-assisted Development</p>
        <p>
          Warsaw, Poland | Authorized to work in Poland (residence card), no sponsorship required | <a href="mailto:alekseydevksh@gmail.com">alekseydevksh@gmail.com</a> | <a href="https://www.linkedin.com/in/alekseydevksh">linkedin.com/in/alekseydevksh</a> | <a href="https://github.com/alekseydevksh">github.com/alekseydevksh</a>
        </p>

        <h2>SUMMARY</h2>
        <p>Senior frontend engineer with 14 years of commercial web development, including 10 with React and 7 with TypeScript. I work mostly on frontend architecture, design systems, accessibility, and performance in large React and Next.js applications. I started two design systems. The one at Productive Edge, plus the AI-assisted workflow we built on top of it, cut the time to deliver a UI component by about 75%. I have led frontend teams on two projects and run 30+ technical interviews. My clients were in travel, e-commerce, fintech, and healthcare. Outside the frontend, I have hands-on experience with Node.js (NestJS, Express), GraphQL, and PostgreSQL, and I shipped a React Native app to the App Store and Google Play.</p>

        <h2>EXPERIENCE</h2>
        <h3><span><strong>Senior Software Engineer</strong> | <a href="https://www.productiveedge.com/">Productive Edge</a> – Warsaw, Poland</span> <span>Dec 2019 – Present</span></h3>
        <p>Worked on 8+ client projects as a senior engineer and frontend team lead at a digital consultancy serving Fortune 1000 clients. This included architecture decisions, code reviews, and mentoring.</p>
        <p className="key"><strong>Key project:</strong> multi-market travel booking platform (Next.js, Magnolia CMS); co-owned the frontend architecture and tooling.</p>
        <ul>
          <li>Migrated the full CMS UI (200+ components) from FreeMarker templates to server-rendered Next.js. I was one of the first to propose the move. We went component by component for 2 years, kept shipping features, and retired the legacy stack in 2026.</li>
          <li>Integrated the Next.js frontend with Magnolia CMS (headless), a BFF service, and third-party pricing and availability APIs.</li>
          <li>Proposed and co-built a design system: ~100 complex components and 100+ reusable building blocks on Figma design tokens. Set up Storybook with Chromatic visual regression, so designers, QA, and product managers review UI before release. That cut the time for a new component from 5–6 days to 2–3 (sprint estimates).</li>
          <li>Built an AI-assisted workflow on top of the design system together with the team: coding agents (Claude Code, Cursor), Figma MCP, spec-driven development (OpenSpec), and custom AI skills for component generation that I wrote and improved. AI-written code gets the usual code review and pre-push checks. After a year of daily use, a component takes 1–1.5 days.</li>
          <li>Improved Core Web Vitals, bundle size, and rendering performance; key booking pages are now in the “good” range (LCP under 2.5 s). Optimized responsive images with imgix and art direction.</li>
          <li>Added SEO structured data (schema.org) and GA4 analytics tracking (via GTM) to every page. Wrote unit and component tests (Jest, React Testing Library); automated accessibility checks (WCAG 2.1 AA, axe) run in Storybook.</li>
          <li>Delivered the key homepage components and landing pages for Black Friday, the brand&apos;s highest-revenue period of the year.</li>
          <li>Owned the shared header and footer, shipped as standalone JS/CSS bundles embedded in another team&apos;s application (micro-frontend-style integration).</li>
          <li>Handled backend changes in the Java-based Magnolia CMS when features required them: extended content models and component dialogs, wrote Groovy content-migration scripts, and adapted the content delivery layer for the Next.js frontend.</li>
          <li>Took part in production on-call: investigated incidents and shipped hotfixes.</li>
        </ul>
        <h4>Earlier work at Productive Edge:</h4>
        <ul>
          <li><strong>Frontend Team Lead</strong>, education platform MVP (registration, CMS, LMS, badges): led 4 frontend engineers and launched in 4 months on Next.js, Redux, and Bootstrap. Cut scope to the core and used ready-made services such as Auth0.</li>
          <li><strong>Frontend Team Lead</strong>, Jira-like task management app for assigning, reassigning, and tracking tasks: led 3 frontend engineers building a TypeScript and React SPA with Material UI, drag-and-drop, Formik/Yup forms, and real-time Firebase notifications.</li>
          <li>On both projects, ran code reviews, 1:1s, and mentoring; conducted 30+ technical interviews and onboarded new hires.</li>
          <li>In 2020, proposed and started a design system for a store-management SPA used worldwide (React, Redux, TypeScript, Storybook with accessibility checks, Lerna monorepo). It is still in use. Built responsive, accessible interfaces and covered them with Jest unit tests and Puppeteer and Cypress end-to-end tests in a Jenkins CI pipeline.</li>
        </ul>
        <p className="stack">Stack: React, TypeScript, Next.js, Angular, RxJS, Node.js, Java</p>

        <h3><span><strong>Software Engineer</strong> | <a href="https://www.effectivesoft.com/">EffectiveSoft</a> – Minsk, Belarus</span> <span>Dec 2016 – Dec 2019</span></h3>
        <ul>
          <li>Delivered 10 major projects and received two Project Excellence Awards (2018, 2019).</li>
          <li>Rebuilt an investment platform&apos;s web interface as a React SPA (team project). After release the platform gained 3K+ new users and 50% more assets under management.</li>
          <li>Built a full-stack admin panel (CMS) end to end, with a Node.js/Express API and a MySQL database, for creating and editing pages; migrated a legacy jQuery application to React/Redux.</li>
          <li>Shipped a React Native app to the App Store and Google Play, powered by content from the admin panel I built.</li>
          <li>Improved UI/UX and page load times of a customer-facing e-commerce platform with 200K+ monthly unique visitors.</li>
          <li>Mentored and trained 3 developers; conducted interviews and onboarding; gave internal tech talks.</li>
        </ul>
        <p className="stack">Stack: React, Redux, Angular, JavaScript, Node.js, React Native</p>

        <h3><span><strong>Software Engineer</strong> | <a href="https://abiatec.com/">Abiatec</a> – Minsk, Belarus</span> <span>Aug 2014 – Nov 2016</span></h3>
        <ul>
          <li>Designed and built frontends for 30+ web applications (20 from scratch) for banking, e-commerce, construction, healthcare, and energy clients, reaching ~7M users.</li>
          <li>Built two online stores that won 1st (2016) and 3rd (2017) place in the Best Online Store of Belarus awards.</li>
        </ul>

        <h3><span><strong>Freelance Web Developer (part-time)</strong> | Worldwide, Remote</span> <span>Jul 2012 – Oct 2019</span></h3>
        <p className="about">Worked with clients in e-commerce, <a href="https://everhour.com/">time management</a>, entertainment, tourism, fintech, and <a href="http://www.space-awareness.org/en/">aerospace</a>.</p>
        <ul>
          <li>Built landing pages and online stores for 15 small businesses (20+ projects); three of them moved their sales fully online.</li>
          <li>Advised clients on technology, including when an existing CMS made more sense than a custom build.</li>
        </ul>

        <h2>SKILLS</h2>
        <ul>
          <li><strong>Frontend &amp; Architecture:</strong> TypeScript, JavaScript (ES6+), React, Next.js (App Router, React Server Components), React Router, HTML5, CSS3, SCSS (Sass), state management (Redux, Context API, Zustand, RxJS), React Query (TanStack Query), Apollo Client, server-side rendering (SSR), frontend architecture, micro-frontends (Module Federation), Angular, React Native</li>
          <li><strong>Design Systems &amp; UI:</strong> design systems, reusable component libraries, design tokens, atomic design, Storybook, Chromatic (visual regression), Figma, responsive design, Tailwind CSS, Radix UI, Material UI, CSS-in-JS (styled-components)</li>
          <li><strong>Backend &amp; APIs:</strong> Node.js (NestJS, Express, Fastify), REST APIs, API integration, GraphQL, WebSockets, BFF, SQL (PostgreSQL, MySQL), MongoDB, Redis, Prisma, TypeORM, Firebase, auth (Auth0, JWT), headless CMS (Magnolia CMS; basic Java and Groovy)</li>
          <li><strong>Performance, Accessibility &amp; SEO:</strong> performance optimization (bundle size, re-renders), Core Web Vitals, Lighthouse, web accessibility (a11y, WCAG 2.1 AA, axe), SEO (schema.org), internationalization (i18n, next-intl), analytics (GA4, GTM, data layer)</li>
          <li><strong>Testing:</strong> unit testing, component testing, end-to-end (E2E) testing: Jest, Vitest, React Testing Library, Cypress, Puppeteer, Playwright</li>
          <li><strong>AI Developer Tooling:</strong> Claude Code, Cursor, custom AI skills for code generation, Figma MCP, OpenSpec (spec-driven development), agentic coding workflows, prompt engineering, LLM integrations, RAG</li>
          <li><strong>Build, CI/CD &amp; Cloud:</strong> Git, Webpack, Vite, monorepo (pnpm workspaces, Nx, Lerna), CI/CD, GitHub Actions, Jenkins, Azure DevOps, Docker, AWS</li>
          <li><strong>Leadership:</strong> team leadership, mentoring, code review, technical interviews, onboarding, Agile (Scrum), work with designers, QA, product managers, and business stakeholders</li>
        </ul>

        <h2>PROJECTS &amp; CERTIFICATIONS</h2>
        <ul>
          <li><strong>MFE Marketplace</strong> (2026, <a href="https://github.com/alekseydevksh/mfe-marketplace">GitHub</a>, <a href="https://mp-shell.pages.dev">live</a>): micro-frontend storefront of 4 independently deployed apps (React shell and 3 remotes) composed at runtime with Module Federation 2.0. Includes Zod-validated event and URL contracts, lint-enforced boundaries, per-remote error boundaries with retry, Sentry error monitoring per remote, Playwright e2e, and 5 ADRs on the trade-offs. Built spec-first with an AI coding agent under human review.</li>
          <li><strong>Frontend Pattern Lab</strong> (2026, <a href="https://github.com/alekseydevksh/frontend-pattern-lab">GitHub</a>, <a href="https://frontend-pattern-lab.vercel.app">live</a>, in progress): interactive lessons on frontend architecture patterns for large React apps. Next.js 16 static export with a custom animation engine, design tokens with light and dark themes, Storybook, and Vitest, Playwright, and axe tests. CI enforces a 150 KB JS budget per route; Lighthouse 100 on mobile and LCP 0.75 s.</li>
          <li><strong>Design System Copilot</strong> (2026, <a href="https://github.com/alekseydevksh/ds-copilot">GitHub</a>): full-stack Nx monorepo with a Next.js chat UI and a NestJS API that streams Claude answers, plus a PostgreSQL (pgvector) schema with Drizzle migrations.</li>
          <li><strong>Pantry</strong> (2026, <a href="https://github.com/alekseydevksh/pantry">GitHub</a>): React Native (Expo) grocery app with an offline-first cart, Apollo Client normalized cache, feature flags, and Jest/RNTL tests in a pnpm workspaces monorepo with GitHub Actions CI.</li>
          <li><strong>AI automation:</strong> LLM-powered Telegram bots, AI chatbots, n8n workflow automations, and a RAG prototype.</li>
          <li><strong>Node.js course, RS School</strong> (2025, <a href="https://app.rs.school/certificate/4qw8gz5d">certificate</a>): NestJS and Fastify/Prisma APIs (REST, GraphQL with DataLoader), PostgreSQL, JWT auth, WebSockets, Docker, and Jest/Supertest tests.</li>
        </ul>

        <h2>EDUCATION</h2>
        <h3><span><strong>Bachelor&apos;s degree,</strong> <a href="https://www.bsuir.by/en/">Belarusian State University of Informatics and Radioelectronics</a> (BSUIR)</span> <span>2011 – 2016</span></h3>
        <p>Engineering-Psychological Maintenance of Information Technology (human factors and human–computer interaction)</p>
        <h3><span><strong>Associate&apos;s degree,</strong> <a href="https://mrk-bsuir.by/en/">Minsk Radioengineering College</a> (BSUIR affiliate)</span> <span>2007 – 2011</span></h3>
        <p>Design and Manufacture of Radio-Electronic Equipment</p>

        <h2>LANGUAGES</h2>
        <p>English (C1) · Polish (B1+, certified B1) · Russian (native) · Belarusian (native)</p>
        <p className="consent">I agree to the processing of my personal data for the purposes of the recruitment process in accordance with Regulation (EU) 2016/679 (GDPR).</p>
      </article>
    </main>
  );
}
