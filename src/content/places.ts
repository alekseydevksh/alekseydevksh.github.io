/** All portfolio copy lives here. Both the city and the classic version read it. */
export type PlaceId = 'station' | 'platform' | 'workshop' | 'arcade' | 'gym' | 'tattoo' | 'post'
  | 'market' | 'underground' | 'school' | 'bank' | 'shops' | 'control' | 'travel' | 'everhour' | 'cafe';

export interface Place {
  id: PlaceId;
  /** Text on the building sign. */
  sign: string;
  /** For names that keep their capital letter in a sentence. */
  name?: string;
  /** Short name on the map. */
  map: string;
  title: string;
  lead: string;
  points: string[];
  links?: { text: string; href: string }[];
}

export const person = {
  name: 'Aliaksei Dzeuksh',
  role: 'Senior Frontend Engineer',
  summary:
    'I have built for the web for 14 years. The part I like most is the layer between design and code.',
  location: 'Warsaw, Poland',
};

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

/** Three floors of the biggest building. */
export const platformTabs = [
  {
    id: 'migration',
    label: 'Migration',
    lead: 'The old tower ran on FreeMarker templates. Tap a floor to move it to Next.js. The city stays open while you work, just as ours did.',
    points: [
      '200+ components moved one by one over two years',
      'Pages render on the server and pull data from a CMS, a BFF service and third-party APIs',
      'The old stack was switched off in 2026',
    ],
  },
  {
    id: 'system',
    label: 'Design system',
    lead: 'Every building here picked its own colour. Choose one token and the city agrees.',
    points: [
      'About 100 complex components and 100+ building blocks on Figma tokens',
      'A new component went from 5–6 days to 2–3',
      'Designers, QA and product managers review changes in Storybook before release',
    ],
  },
  {
    id: 'quality',
    label: 'Quality',
    lead: 'The parts guests never notice, which is the point.',
    points: [
      'Key booking pages reach a good LCP, under 2.5 seconds',
      'Accessibility checks to WCAG 2.1 AA run on components in Storybook',
      'Visual, unit and component tests guard every release',
    ],
  },
] as const;

/** Café menu. `icon` is the latte art, drawn in a 24 by 24 box. */
export const industries = [
  { name: 'Travel', where: 'Productive Edge, freelance', text: 'A booking platform for many markets, and tourism clients as a freelancer.', icon: 'M12 2L13.6 9L22 14V16L13.6 13.6L13 18.5L15.5 20.4V22L12 21L8.5 22V20.4L11 18.5L10.4 13.6L2 16V14L10.4 9Z' },
  { name: 'E-commerce', where: 'EffectiveSoft, Abiatec, freelance', text: 'Two award-winning stores, a shop with 200,000+ visitors a month, and stores for small businesses.', icon: 'M5 8H19L20 21H4ZM8.5 8A3.5 3.5 0 0 1 15.5 8H14A2 2 0 0 0 10 8Z' },
  { name: 'Finance', where: 'EffectiveSoft, Abiatec, freelance', text: 'An investment platform redesign, web applications for banks, and fintech clients as a freelancer.', icon: 'M12 3L21 8V10H3V8ZM5 11H8V18H5ZM10.5 11H13.5V18H10.5ZM16 11H19V18H16ZM3 19H21V21H3Z' },
  { name: 'Education', where: 'Productive Edge', text: 'I led the frontend of a learning platform MVP that launched in 4 months.', icon: 'M12 4L23 9L12 14L1 9ZM6 12.5L12 15.5L18 12.5V17C15 20 9 20 6 17Z' },
  { name: 'Retail', where: 'Productive Edge', text: 'I started the design system of a store-management app that is used worldwide.', icon: 'M4 4H20L22 10H2ZM4 11H20V21H14V15H10V21H4Z' },
  { name: 'Healthcare', where: 'Abiatec', text: 'Web applications for healthcare clients.', icon: 'M9 3H15V9H21V15H15V21H9V15H3V9H9Z' },
  { name: 'Energy', where: 'Abiatec', text: 'Web applications for energy clients.', icon: 'M14 2L4 14H11L9 22L20 9H13Z' },
  { name: 'Construction', where: 'Abiatec', text: 'Web applications for construction clients.', icon: 'M2 4H10V9H2ZM12 4H22V9H12ZM2 11H6V16H2ZM8 11H16V16H8ZM18 11H22V16H18ZM2 18H10V22H2ZM12 18H22V22H12Z' },
  { name: 'Time management', where: 'Freelance', text: 'The website of Everhour. It has its own building in the Projects district.', icon: 'M12 2A10 10 0 1 0 12.01 2ZM11 6H13V11.4L17 14L16 15.7L11 12.6Z' },
  { name: 'Entertainment', where: 'Freelance', text: 'Client work next to my main job, 2012 to 2019.', icon: 'M9 4L20 2V16A3.4 3 0 1 1 18 13.4V7L11 8.4V19A3.4 3 0 1 1 9 16.4Z' },
  { name: 'Space', where: 'Freelance', text: 'Work for Space Awareness, space-awareness.org.', icon: 'M12 1C16 4 17 9 16 14L19 17V21L15 18H9L5 21V17L8 14C7 9 8 4 12 1ZM12 7A2 2 0 1 0 12.01 7ZM10 19H14L12 23Z' },
] as const;

export const places: Record<PlaceId, Place> = {
  station: {
    id: 'station',
    sign: 'STATION',
    map: 'Station',
    title: 'From Minsk to Warsaw',
    lead: 'The short version of the journey so far.',
    points: [
      'Productive Edge, Warsaw: senior engineer since 2019, frontend team lead on two projects',
      'EffectiveSoft, Minsk: 10 major projects and two Project Excellence Awards, 2016 to 2019',
      'Abiatec, Minsk: frontends for 30+ web applications, 2014 to 2016',
    ],
  },
  platform: {
    id: 'platform',
    sign: 'TRAVEL PLATFORM',
    map: 'Platform',
    title: 'The biggest building in town',
    lead: 'My latest project: a travel booking platform for many markets.',
    points: platformTabs.flatMap((t) => [...t.points]),
  },
  workshop: {
    id: 'workshop',
    sign: 'ROBOT WORKSHOP',
    map: 'Robots',
    title: 'Robots build, people decide',
    lead: 'Coding agents work from a blueprint. A human reviews every change.',
    points: [
      'Claude Code and Cursor with custom skills, Figma MCP and OpenSpec',
      'The frontend team has used the workflow daily for a year',
      'A component now takes 1–1.5 days',
    ],
  },
  arcade: {
    id: 'arcade',
    sign: 'STACK ARCADE',
    map: 'Arcade',
    title: 'Feed the snake',
    lead: 'It only eats things I have worked with.',
    points: [],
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
  post: {
    id: 'post',
    sign: 'POST OFFICE',
    map: 'Post',
    title: 'Send me a letter',
    lead: 'I read everything that arrives here.',
    points: [],
  },
  market: {
    id: 'market',
    sign: 'MARKET',
    map: 'Market',
    title: 'Break a stall, keep the market',
    lead: 'MFE Marketplace is my own project: one shop made of four apps that ship on their own.',
    points: [
      'A React shell loads three remotes while the page runs, with Module Federation 2.0',
      'Every remote has its own error boundary with a retry',
      'Apps talk through typed events and the URL, never through each other’s code',
    ],
    links: [
      { text: 'Open the live shop', href: 'https://mp-shell.pages.dev' },
      { text: 'Read the code', href: 'https://github.com/alekseydevksh/mfe-marketplace' },
    ],
  },
  underground: {
    id: 'underground',
    sign: 'UNDERGROUND',
    map: 'Pipes',
    title: 'What runs below the page',
    lead: 'Turn the pipes until data gets from the database to the screen.',
    points: [
      'Built a full admin panel for a client: Node.js and Express API, MySQL, React',
      'NestJS, GraphQL and PostgreSQL in my own projects and an RS School course',
      'Changed content models and wrote Groovy migrations in a Java-based CMS',
    ],
    links: [{ text: 'See Design System Copilot, a NestJS and Next.js project', href: 'https://github.com/alekseydevksh/ds-copilot' }],
  },
  school: {
    id: 'school',
    sign: 'SCHOOL',
    map: 'School',
    title: 'Four months to open a school',
    lead: 'I led the frontend of an education platform MVP. Pick what goes in: you have 16 weeks.',
    points: [
      'Led 4 frontend engineers and launched in 4 months',
      'We cut the scope to the core and used ready-made services such as Auth0',
      'Led a second team of 3, and ran 30+ technical interviews',
    ],
  },
  bank: {
    id: 'bank',
    sign: 'BANK',
    map: 'Bank',
    title: 'A new face for investments',
    lead: 'We redesigned the web interface of an investment platform. Pull the lever to release it.',
    points: ['3,000+ new users after the release', '50% more assets under management'],
  },
  shops: {
    id: 'shops',
    sign: 'SHOPS',
    map: 'Shops',
    title: 'Shops with a trophy shelf',
    lead: 'I have built online stores since my first years in the job. Open the curtains.',
    points: [
      'Two stores took 1st and 3rd place in the Best Online Store of Belarus awards',
      '20+ freelance projects for 15 small businesses, and three of them moved sales fully online',
      'Faster pages for a store with 200,000+ visitors a month',
    ],
  },
  everhour: {
    id: 'everhour',
    sign: 'EVERHOUR',
    name: 'Everhour',
    map: 'Hours',
    title: 'Every minute counts',
    lead: 'Everhour makes a time tracker. As a freelancer I built the frontend of its main website. Now track one hour: stop the clock at 60 minutes.',
    points: [
      'The whole website frontend, built alone, with the full design and its animations',
      'Including the page about the Everhour and Asana integration',
      'The website only: other people built the tracker itself',
    ],
    links: [{ text: 'Open everhour.com', href: 'https://everhour.com' }],
  },
  cafe: {
    id: 'cafe',
    sign: 'CAFÉ',
    map: 'Café',
    title: 'Industries on the menu',
    lead: 'I have worked for many kinds of business. Order one and I will tell you about it.',
    points: [],
  },
  travel: {
    id: 'travel',
    sign: 'AIRPORT',
    map: 'Travel',
    title: 'About 48 countries so far',
    lead: 'I love to travel. Pick a country and get a stamp.',
    points: [
      'About 48 countries, most of Europe among them',
      'Further away: Japan, Taiwan, Hong Kong, Vietnam, Cambodia, Sri Lanka and Australia',
    ],
  },
  control: {
    id: 'control',
    sign: 'CONTROL ROOM',
    map: 'Speed',
    title: 'Fast, and open to everyone',
    lead: 'This page is slow and hard to use. Fix it.',
    points: [
      'Key booking pages load their main content in under 2.5 seconds',
      'Accessibility to WCAG 2.1 AA is part of the work from day one',
      'Frontend Pattern Lab, my own project: Lighthouse 100 on mobile',
    ],
    links: [{ text: 'Open Frontend Pattern Lab', href: 'https://frontend-pattern-lab.vercel.app' }],
  },
};

/** Parts of the city. The large map names them, and the classic version uses the same order. */
export type DistrictId = 'hello' | 'latest' | 'earlier' | 'projects' | 'skills' | 'hobbies';
export const districts: { id: DistrictId; name: string; text: string; colour: string; places: PlaceId[] }[] = [
  { id: 'hello', name: 'Start here', text: 'Who I am, how to reach me', colour: '#2c62b8', places: ['station', 'cafe', 'post'] },
  { id: 'latest', name: 'Latest work', text: 'Travel platform, AI workflow', colour: '#b8661a', places: ['platform', 'workshop'] },
  { id: 'earlier', name: 'Earlier work', text: 'Education, investments, stores', colour: '#a03a4c', places: ['school', 'bank', 'shops'] },
  { id: 'projects', name: 'Projects', text: 'My own and freelance', colour: '#6d45a8', places: ['market', 'control', 'everhour'] },
  { id: 'skills', name: 'Skills', text: 'Frontend and what runs below', colour: '#1f6f78', places: ['arcade', 'underground'] },
  { id: 'hobbies', name: 'Hobbies', text: 'Training, tattoos, travel', colour: '#3f7a2a', places: ['gym', 'tattoo', 'travel'] },
];
export const placeOrder: PlaceId[] = districts.flatMap((d) => d.places);
