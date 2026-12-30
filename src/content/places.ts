/** All copy of the city lives here. The CV has its own text in `app/classic/page.tsx`. */
export type CompanyId = 'productive' | 'effective' | 'abiatec' | 'freelance';
export type PlaceId = 'station' | 'industries' | 'post' | CompanyId | 'arcade' | 'underground' | 'control' | 'team' | 'gym' | 'tattoo' | 'travel';
export type ProjectId = 'platform' | 'workshop' | 'school' | 'helpdesk' | 'stores' | 'bank' | 'pension' | 'bigshop'
  | 'shops' | 'webapps' | 'everhour' | 'small' | 'market' | 'code';

interface Copy {
  title: string;
  /** My part in it. */
  role?: string;
  lead: string;
  points: string[];
  links?: { text: string; href: string }[];
}

export interface Place extends Copy {
  id: PlaceId;
  /** Text on the building sign. */
  sign: string;
  /** For names that keep their capital letter in a sentence. */
  name?: string;
  /** Short name on the map. */
  map: string;
}

export interface Project extends Copy {
  /** Short name on the plate. */
  name: string;
  sign?: string;
  colour: string;
  stack?: string[];
}

/** The public address. Link previews and search engines need it in full. */
export const SITE_URL = 'https://alekseydevksh.github.io';

export const person = {
  name: 'Aliaksei Dzeuksh',
  role: 'Senior Frontend Engineer',
  summary:
    '14 years in web development. React, TypeScript, Next.js, Node.js, React Native, design systems and AI-assisted development.',
  location: 'Warsaw, Poland',
  email: 'alekseydevksh@gmail.com',
};

/** The CV exported from the document, kept in `public/`. The path is relative, so it works at any address. */
export const CV_FILE = 'Aliaksei-Dzeuksh-CV.pdf';

export const links = [
  { label: 'Email', text: 'alekseydevksh@gmail.com', href: 'mailto:alekseydevksh@gmail.com' },
  { label: 'LinkedIn', text: 'alekseydevksh', href: 'https://www.linkedin.com/in/alekseydevksh' },
  { label: 'GitHub', text: 'alekseydevksh', href: 'https://github.com/alekseydevksh' },
];

/** The snake eats these in order, so the most important ones come first. */
export const skills = [
  { code: 'TS', name: 'TypeScript', colour: '#3178c6' },
  { code: 'JS', name: 'JavaScript', colour: '#e3bd23' },
  { code: 'Re', name: 'React', colour: '#23a3c4' },
  { code: 'Nx', name: 'Next.js', colour: '#3b414b' },
  { code: 'Rd', name: 'Redux', colour: '#764abc' },
  { code: 'Tw', name: 'Tailwind CSS', colour: '#1299a8' },
  { code: 'Sb', name: 'Storybook', colour: '#e0457b' },
  { code: 'No', name: 'Node.js', colour: '#4a8f3c' },
  { code: 'Ns', name: 'NestJS', colour: '#d0304a' },
  { code: 'Gq', name: 'GraphQL', colour: '#c9359a' },
  { code: 'Pg', name: 'PostgreSQL', colour: '#33638c' },
  { code: 'Pw', name: 'Playwright', colour: '#3c9a58' },
  { code: 'Rn', name: 'React Native', colour: '#4668d8' },
  { code: 'Ng', name: 'Angular', colour: '#b7283a' },
  { code: 'Rx', name: 'RxJS', colour: '#b0258a' },
  { code: 'Dk', name: 'Docker', colour: '#2a83d6' },
];

/** Three parts of the tower. */
export const platformTabs = [
  {
    id: 'migration',
    label: 'Migration',
    lead: 'A two-year migration from FreeMarker templates to Next.js. We moved the site piece by piece, without stopping work on new features. Tap a floor to move it.',
    points: [
      '200+ components moved one by one over 2 years',
      'Pages render on the server and pull data from a CMS, a BFF service and third-party APIs',
      'The old stack was switched off in 2026',
    ],
  },
  {
    id: 'system',
    label: 'Design system',
    lead: 'A design system keeps every page consistent. Here each building has its own colour. Choose one, and the whole city changes.',
    points: [
      'About 100 complex components and 100+ building blocks on Figma tokens',
      'A new component went from 5–6 days to 2–3',
      'Designers, QA and product managers review changes in Storybook before release',
    ],
  },
  {
    id: 'quality',
    label: 'Quality',
    lead: 'Speed, accessibility and tests. Users do not see this work, but they feel it.',
    points: [
      'Key booking pages show their main content in under 2.5 seconds',
      'Accessibility checks to WCAG 2.1 AA run on components in Storybook',
      'Visual, unit and component tests guard every release',
    ],
  },
] as const;

/** The billboards. `icon` is drawn in a 24 by 24 box. The most telling ones come first. */
export const industries = [
  { name: 'Travel', colour: '#1f7f9c', where: 'Productive Edge, freelance', text: 'A multi-market travel booking platform at Productive Edge. Before that, freelance projects for tourism clients.', icon: 'M12 2L13.6 9L22 14V16L13.6 13.6L13 18.5L15.5 20.4V22L12 21L8.5 22V20.4L11 18.5L10.4 13.6L2 16V14L10.4 9Z' },
  { name: 'E-commerce', colour: '#a8437a', where: 'EffectiveSoft, Abiatec, freelance', text: 'Two award-winning stores, a shop with 200,000+ visitors a month, and stores for small businesses.', icon: 'M5 8H19L20 21H4ZM8.5 8A3.5 3.5 0 0 1 15.5 8H14A2 2 0 0 0 10 8Z' },
  { name: 'Finance', colour: '#2f7a5a', where: 'EffectiveSoft, Abiatec, freelance', text: 'An investment platform redesign and a pension app at EffectiveSoft, web applications for banks at Abiatec, and freelance projects for fintech clients.', icon: 'M12 3L21 8V10H3V8ZM5 11H8V18H5ZM10.5 11H13.5V18H10.5ZM16 11H19V18H16ZM3 19H21V21H3Z' },
  { name: 'Education', colour: '#b8452f', where: 'Productive Edge', text: 'I led the frontend of an education platform MVP that launched in 4 months.', icon: 'M12 4L23 9L12 14L1 9ZM6 12.5L12 15.5L18 12.5V17C15 20 9 20 6 17Z' },
  { name: 'Retail', colour: '#c0621a', where: 'Productive Edge', text: 'I started the design system of a store-management app that is used worldwide.', icon: 'M4 4H20L22 10H2ZM4 11H20V21H14V15H10V21H4Z' },
  { name: 'Healthcare', colour: '#c23b3b', where: 'EffectiveSoft, Abiatec', text: 'Web applications for healthcare clients.', icon: 'M9 3H15V9H21V15H15V21H9V15H3V9H9Z' },
  { name: 'Energy', colour: '#8a6a10', where: 'Abiatec', text: 'Web applications for energy clients.', icon: 'M14 2L4 14H11L9 22L20 9H13Z' },
  { name: 'Construction', colour: '#6a5a4a', where: 'Abiatec', text: 'Web applications for construction clients.', icon: 'M2 4H10V9H2ZM12 4H22V9H12ZM2 11H6V16H2ZM8 11H16V16H8ZM18 11H22V16H18ZM2 18H10V22H2ZM12 18H22V22H12Z' },
  { name: 'Time management', colour: '#3d7f62', where: 'Freelance', text: 'The website of Everhour, a time tracker. You can see it in the Freelance building.', icon: 'M12 2A10 10 0 1 0 12.01 2ZM11 6H13V11.4L17 14L16 15.7L11 12.6Z' },
  { name: 'Entertainment', colour: '#7a4fb0', where: 'Freelance', text: 'Freelance projects for entertainment clients, 2012 to 2019.', icon: 'M9 4L20 2V16A3.4 3 0 1 1 18 13.4V7L11 8.4V19A3.4 3 0 1 1 9 16.4Z' },
  { name: 'Space', colour: '#2b3f78', where: 'Freelance', text: 'A freelance project for Space Awareness (space-awareness.org).', icon: 'M12 1C16 4 17 9 16 14L19 17V21L15 18H9L5 21V17L8 14C7 9 8 4 12 1ZM12 7A2 2 0 1 0 12.01 7ZM10 19H14L12 23Z' },
] as const;

/** What the company buildings open. The number is the total, the projects are the ones with a story here. */
export const companies: Record<CompanyId, { count: { number: string; text: string }; projects: ProjectId[] }> = {
  productive: { count: { number: '8+', text: 'client projects' }, projects: ['platform', 'workshop', 'school', 'helpdesk', 'stores'] },
  effective: { count: { number: '10', text: 'major projects' }, projects: ['bank', 'pension', 'bigshop'] },
  abiatec: { count: { number: '30+', text: 'web apps' }, projects: ['webapps', 'shops'] },
  freelance: { count: { number: '20+', text: 'client projects' }, projects: ['everhour', 'small', 'market', 'code'] },
};

export const projects: Record<ProjectId, Project> = {
  platform: {
    name: 'Booking platform',
    sign: 'BOOKING PLATFORM',
    colour: '#d98f2b',
    title: 'Multi-market travel booking platform',
    role: 'Senior engineer, co-owner of the frontend architecture',
    stack: ['Next.js', 'React', 'TypeScript', 'Magnolia CMS', 'Storybook'],
    lead: 'My latest and biggest project: people in many countries book their trips here.',
    points: platformTabs.flatMap((t) => [...t.points]),
  },
  workshop: {
    name: 'AI workflow',
    colour: '#7a4fb0',
    title: 'AI-assisted development workflow',
    role: 'Co-designed this way of working for the multi-market travel booking platform',
    stack: ['Cursor', 'Claude Code', 'Figma MCP', 'OpenSpec'],
    lead: 'Robots build, a person decides. Agents turn a design into tested code, and an engineer reviews every change. Press the button to see it work.',
    points: [
      'The frontend team has used it every day for a year',
      'Our own AI skills teach the agents the rules of the design system',
      'Checks run before every push, and nothing ships without a human review',
    ],
  },
  school: {
    name: 'Education platform',
    colour: '#b8452f',
    title: 'Education platform MVP, live in 4 months',
    role: 'Frontend team lead, 4 engineers',
    stack: ['Next.js', 'Redux', 'Bootstrap', 'Auth0'],
    lead: 'We built it from zero in 4 months, so the hard part was choosing what to build first. What would you choose?',
    points: [
      'Registration, content pages, courses and badges, live after 4 months',
      'We cut the scope to the core and used ready-made services where we could',
      'I ran the code reviews, 1:1s and mentoring in the team',
    ],
  },
  helpdesk: {
    name: 'Task manager',
    colour: '#5b6bc0',
    title: 'Jira-like app for managing team tasks',
    role: 'Frontend team lead, 3 engineers',
    stack: ['React', 'TypeScript', 'Material UI', 'Formik', 'Firebase'],
    lead: 'People in a company use it to give each other tasks and follow them until they are done. Try it: finish all the tasks by dragging or tapping them.',
    points: [
      'Assign a task, move it across the board, see who works on what',
      'Everybody sees changes at once, through live notifications',
      'I ran the code reviews, 1:1s and mentoring in the team',
    ],
  },
  stores: {
    name: 'Store management',
    colour: '#2f8a7c',
    title: 'Store management app used worldwide',
    role: '2020. Started the design system',
    stack: ['React', 'Redux', 'TypeScript', 'Storybook', 'Lerna', 'Jest', 'Cypress'],
    lead: 'Staff around the world run their stores with this app. It had no design system, so I started one. Pick a button and see it change in every store.',
    points: [
      'The design system is still in use today',
      'Accessibility checks were part of it from the start',
      'Covered by unit tests and end-to-end tests that ran on every change',
    ],
  },
  bank: {
    name: 'Investment platform',
    colour: '#3f6f6a',
    title: 'Investment platform redesign',
    role: 'Frontend, together with the team',
    stack: ['React'],
    lead: 'An investment platform had an old interface that was hard to use. We rebuilt it. Pull the lever to release the new one.',
    points: ['3,000+ new users after the release', '50% more assets under management'],
  },
  pension: {
    name: 'myPension',
    colour: '#d2622c',
    title: 'Admin panel, web app and mobile app',
    role: 'Backend, web and mobile in one project',
    stack: ['Node.js', 'Express', 'MySQL', 'React', 'Redux', 'React Native'],
    lead: 'myPension is a German pension provider. I worked on the server, the web app and the phone app. Publish a text and see it on the web and the phone at once.',
    points: [
      'Built the admin panel end to end: the database, the API and the page editor',
      'Moved the old jQuery app to React and Redux',
      'Shipped the phone app to the App Store and Google Play, with content from the same panel',
    ],
    links: [{ text: 'Open mypension.de', href: 'https://mypension.de/' }],
  },
  bigshop: {
    name: 'E-commerce platform',
    colour: '#8d3f6d',
    title: 'E-commerce platform with 200,000+ visitors a month',
    role: 'Interface and speed',
    lead: 'An online shop for a very large audience. My part was to make it nicer to use and faster to open.',
    points: ['Better interface and user experience', 'Shorter page load times'],
  },
  shops: {
    name: 'Award-winning stores',
    colour: '#a8437a',
    title: 'Two award-winning online stores',
    role: 'Built both online stores',
    lead: 'Two of the online stores I built here won awards. Tap a curtain to see them.',
    points: ['1st and 3rd place in the Best Online Store of Belarus awards'],
  },
  webapps: {
    name: 'Web apps',
    colour: '#3b7f9e',
    title: 'Frontends for 30+ web applications',
    role: 'Design and frontend',
    lead: 'Every small screen on the roof stands for one application I designed and built the frontend for.',
    points: [
      '20 of them built from scratch',
      'Clients in banking, e-commerce, construction, healthcare and energy',
      'About 7 million users in total',
    ],
  },
  everhour: {
    name: 'Everhour website',
    colour: '#3d8f62',
    title: 'The website of a time tracker',
    role: 'The whole website frontend, built alone',
    lead: 'Everhour makes a time tracker, and I built the frontend of its main website. And a small game: stop the clock at exactly 60 minutes.',
    points: [
      'The full design with all its animations',
      'Including the page about the Everhour and Asana integration',
      'The website only: other people built the tracker itself',
    ],
    links: [{ text: 'Open everhour.com', href: 'https://everhour.com' }],
  },
  small: {
    name: 'Small businesses',
    colour: '#a8437a',
    title: 'Websites and stores for 15 small businesses',
    role: 'Landing pages and online stores',
    lead: 'Next to my main job I built websites for small businesses, and helped them choose the technology.',
    points: [
      '20+ projects for 15 small businesses',
      'Three of them moved their sales fully online',
      'Honest advice, also when a ready-made CMS made more sense than custom code',
    ],
  },
  market: {
    name: 'MFE Marketplace',
    colour: '#cf6a26',
    title: 'Micro-frontend marketplace',
    role: 'My own project, 2026',
    stack: ['React', 'Module Federation 2.0', 'Zod', 'Playwright', 'Sentry'],
    lead: 'One online shop made of four small apps, each released separately. When one breaks, the others keep working. Break one and see.',
    points: [
      'A React shell loads three other apps while the page runs',
      'Every app has its own error boundary with a retry',
      'Apps talk through typed events and the URL, never through each other’s code',
    ],
    links: [
      { text: 'Open the live shop', href: 'https://mp-shell.pages.dev' },
      { text: 'Read the code', href: 'https://github.com/alekseydevksh/mfe-marketplace' },
    ],
  },
  code: {
    name: 'More projects',
    colour: '#27568f',
    title: 'Three more projects of my own',
    role: 'My own projects, 2026',
    lead: 'The code of all three is public, so you can read it before we talk.',
    points: [
      'Frontend Pattern Lab: interactive lessons on architecture for large React apps',
      'Design System Copilot: a chat in Next.js with a NestJS API that streams Claude answers',
      'Pantry: a grocery app in React Native with a cart that works offline',
    ],
    links: [
      { text: 'Frontend Pattern Lab', href: 'https://github.com/alekseydevksh/frontend-pattern-lab' },
      { text: 'Design System Copilot', href: 'https://github.com/alekseydevksh/ds-copilot' },
      { text: 'Pantry', href: 'https://github.com/alekseydevksh/pantry' },
    ],
  },
};

export const places: Record<PlaceId, Place> = {
  station: {
    id: 'station',
    sign: 'MY CAREER',
    name: 'my career',
    map: 'Career',
    title: '14 years, from Minsk to Warsaw',
    lead: 'The short version of the journey so far.',
    points: [
      'Productive Edge, Warsaw: 8+ client projects since 2019, frontend team lead on two of them',
      'EffectiveSoft, Minsk: 10 major projects and two Project Excellence Awards, 2016 to 2019',
      'Abiatec, Minsk: frontends for 30+ web applications, 2014 to 2016',
      'Freelance, remote and part-time: 20+ projects for 15 small businesses, and clients like Everhour, 2012 to 2019',
    ],
  },
  industries: {
    id: 'industries',
    sign: '11 INDUSTRIES',
    name: 'the industries',
    map: 'Industries',
    title: 'Eleven industries in 14 years',
    lead: 'Every billboard on this building is a business I have built for. Pick one.',
    points: [],
  },
  post: {
    id: 'post',
    sign: 'CONTACT ME',
    name: 'my contacts',
    map: 'Contact',
    title: 'Write to me',
    lead: 'I read everything that arrives here.',
    points: [],
    links: [{ text: 'Download my CV (PDF)', href: CV_FILE }],
  },
  productive: {
    id: 'productive',
    sign: 'PRODUCTIVE EDGE',
    name: 'Productive Edge',
    map: 'Productive Edge',
    title: '8+ client projects since 2019',
    role: 'Warsaw. Senior engineer, and frontend team lead on two projects',
    lead: 'The tower is my latest and biggest project, a multi-market travel booking platform. Next to it are three earlier projects and the way we work with AI.',
    points: [],
  },
  effective: {
    id: 'effective',
    sign: 'EFFECTIVESOFT',
    name: 'EffectiveSoft',
    map: 'EffectiveSoft',
    title: '10 major projects and two awards',
    role: 'Minsk, 2016 to 2019. Software engineer',
    lead: 'The company gave me its Project Excellence Award twice, in 2018 and 2019. Here are three of the projects.',
    points: [],
  },
  abiatec: {
    id: 'abiatec',
    sign: 'ABIATEC',
    name: 'Abiatec',
    map: 'Abiatec',
    title: '30+ web applications, 20 from scratch',
    role: 'Minsk, 2014 to 2016. Software engineer',
    lead: 'I built for clients in five industries, and two of my online stores won awards.',
    points: [],
  },
  freelance: {
    id: 'freelance',
    sign: 'FREELANCE + MY OWN',
    name: 'freelance and my own projects',
    map: 'Freelance',
    title: 'Freelance clients and my own projects',
    role: 'Remote. Clients from 2012 to 2019, my own projects in 2026',
    lead: 'The first two are freelance work I did next to my main job. The other two are projects I build for myself.',
    points: [],
  },
  arcade: {
    id: 'arcade',
    sign: 'TECH STACK',
    name: 'my tech stack',
    map: 'Stack',
    title: 'My tech stack, as a snake game',
    lead: 'Everything the snake eats is a technology I have worked with.',
    points: [],
  },
  underground: {
    id: 'underground',
    sign: 'BACKEND',
    map: 'Backend',
    title: 'Backend: what runs below the page',
    lead: 'A small puzzle: turn the pipes so that data gets from the database to the screen.',
    points: [
      'Built a full admin panel for a client: Node.js and Express API, MySQL, React',
      'NestJS, GraphQL and PostgreSQL in my own projects and an RS School course',
      'Changed content models and wrote Groovy migrations in a Java-based CMS',
    ],
    links: [{ text: 'See Design System Copilot, a NestJS and Next.js project', href: 'https://github.com/alekseydevksh/ds-copilot' }],
  },
  control: {
    id: 'control',
    sign: 'PERFORMANCE',
    map: 'Speed',
    title: 'Performance and accessibility',
    lead: 'This demo page is slow and hard to use. Switch on the fixes one by one.',
    points: [
      'Key booking pages load their main content in under 2.5 seconds',
      'Accessibility to WCAG 2.1 AA is part of the work from day one',
      'Frontend Pattern Lab, my own project: Lighthouse 100 on mobile',
    ],
    links: [{ text: 'Open Frontend Pattern Lab', href: 'https://frontend-pattern-lab.vercel.app' }],
  },
  team: {
    id: 'team',
    sign: 'LEADERSHIP',
    map: 'Team',
    title: 'Two teams led, three engineers mentored',
    lead: 'Good code matters, and so do the people who write it. Choose how to help the juniors, and watch them grow on the roof.',
    points: [
      'Frontend team lead twice at Productive Edge: 4 engineers on the education platform, 3 on the task management app',
      'Code reviews, 1:1s and mentoring on both projects',
      'Mentored 3 juniors at EffectiveSoft, who moved on to client projects',
      '30+ technical interviews, and onboarding for new colleagues',
    ],
  },
  gym: {
    id: 'gym',
    sign: 'GYM',
    map: 'Gym',
    title: 'Outside of work',
    lead: '',
    points: ['Functional training in the Hyrox spirit: snatches, deadlifts and kettlebells'],
  },
  tattoo: {
    id: 'tattoo',
    sign: 'TATTOO STUDIO',
    map: 'Tattoo',
    title: 'Finish my tattoos',
    lead: 'Tattooing is my other passion. Rub the stencil until the ink holds, then look at my arms.',
    points: ['Tattooing'],
  },
  travel: {
    id: 'travel',
    sign: 'AIRPORT',
    map: 'Airport',
    title: '46 countries so far',
    lead: 'I love to travel. Pick a country and get a stamp.',
    points: [
      '46 countries, most of Europe among them',
      'Further away: Japan, China, Taiwan, Vietnam, Cambodia, Malaysia, Singapore, Sri Lanka, Australia, Egypt and Tanzania',
    ],
  },
};

/**
 * The one-minute tour: what a recruiter should know after six stops. A company stop sums up all the work there,
 * the building has the details. The way between the stops is in `world.ts`.
 */
export const tour: { place: PlaceId; title: string; facts?: [number: string, text: string][]; text: string }[] = [
  {
    place: 'industries',
    title: 'Is your industry up there?',
    facts: [['14', 'years'], ['60+', 'projects'], ['11', 'industries']],
    text: 'I have built a multi-market travel booking platform, award-winning online stores, an investment platform and an education platform. If yours is missing, one billboard is still free.',
  },
  {
    place: 'productive',
    title: 'Productive Edge, since 2019',
    facts: [['8+', 'client projects'], ['2', 'design systems started'], ['~75%', 'less time per component']],
    text: 'Senior engineer and frontend team lead at a consultancy for Fortune 1000 clients. I worked on an education platform, a task manager and a store system used worldwide. The latest and biggest is a multi-market travel booking platform: I co-own its frontend architecture, and in a 2-year migration we moved 200+ components to Next.js.',
  },
  {
    place: 'effective',
    title: 'EffectiveSoft, 2016 to 2019',
    facts: [['10', 'major projects'], ['2', 'Project Excellence Awards'], ['+50%', 'assets on a redesigned platform']],
    text: 'I worked on the whole product, not only the frontend. I rebuilt an investment platform with my team, built a CMS with its own Node.js API, and shipped a React Native app to the App Store and Google Play.',
  },
  {
    place: 'abiatec',
    title: 'Abiatec, 2014 to 2016',
    facts: [['30+', 'web applications'], ['~7M', 'users reached'], ['2', 'online store awards']],
    text: 'Frontends for banking, e-commerce, construction, healthcare and energy, 20 of them from scratch. Two of my stores took 1st and 3rd place in the Best Online Store of Belarus awards.',
  },
  {
    place: 'team',
    title: 'I lead and teach',
    facts: [['2', 'frontend teams led'], ['30+', 'technical interviews'], ['3', 'developers mentored']],
    text: 'I led teams of four and three engineers, with code reviews, 1:1s and onboarding. One of them launched an education platform in four months.',
  },
  {
    place: 'post',
    title: 'Shall we talk?',
    text: 'I live in Warsaw and can work in Poland without sponsorship. I speak English (C1) and Polish (B1+).',
  },
];

/** Parts of the city. The large map names them. */
export type DistrictId = 'hello' | 'projects' | 'skills' | 'hobbies';
export const districts: { id: DistrictId; name: string; text: string; colour: string; places: PlaceId[] }[] = [
  { id: 'hello', name: 'Start here', text: 'Who I am and who I worked for', colour: '#2c62b8', places: ['station', 'industries', 'post'] },
  { id: 'projects', name: 'Projects', text: 'One building per company', colour: '#a4471f', places: ['productive', 'effective', 'abiatec', 'freelance'] },
  { id: 'skills', name: 'Skills', text: 'Stack, backend, speed, leadership', colour: '#1f6f78', places: ['arcade', 'underground', 'control', 'team'] },
  { id: 'hobbies', name: 'Hobbies', text: 'Training, tattoos, travel', colour: '#3f7a2a', places: ['gym', 'tattoo', 'travel'] },
];
export const placeOrder: PlaceId[] = districts.flatMap((d) => d.places);
