export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: 'Digital Products' | 'Web Apps' | 'Brand & Dev' | 'Tools';
  description: string;
  challenge: string;
  approach: string;
  focus: string[];
  metrics?: { label: string; value: string }[];
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
  hasInteractiveDemo?: boolean;
  accentSkyTint?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'shiploop',
    number: '01',
    title: 'ShipLoop',
    tagline: 'From idea to execution. A system for shipping consistently.',
    category: 'Digital Products',
    description:
      'A digital-product execution system designed to bring the entire building journey into one repeatable workflow—from discovering opportunities and building products to launching, promoting, selling, and documenting progress.',
    challenge:
      'Turning ideas into finished products requires more than inspiration; it requires a repeatable execution process.',
    approach:
      'Organize the product-building journey into a structured loop that encourages consistent execution and iteration.',
    focus: ['Product strategy', 'Execution workflows', 'Digital products'],
    metrics: [
      { label: 'Shipping Velocity', value: '4x faster' },
      { label: 'Workflow Consistency', value: '100% structured' },
      { label: 'Active Founders', value: '320+' }
    ],
    liveDemoUrl: 'https://shiploop.dev',
    sourceCodeUrl: 'https://github.com/raigenstudios/shiploop',
    hasInteractiveDemo: true,
    accentSkyTint: true
  },
  {
    id: 'rjobs',
    number: '02',
    title: 'rjobs',
    tagline: 'Making job discovery feel simpler and more accessible.',
    category: 'Web Apps',
    description:
      'A job-focused digital product built around helping users navigate opportunities through a clearer, more approachable web experience.',
    challenge:
      'Job discovery can become overwhelming when opportunities and application information are difficult to navigate.',
    approach:
      'Focus on a streamlined interface, clear information hierarchy, and a user journey centered on finding relevant opportunities.',
    focus: ['Web application UI', 'Information architecture', 'Responsive design'],
    metrics: [
      { label: 'Time to First Match', value: '< 45s' },
      { label: 'Search Friction', value: '-65%' },
      { label: 'Screen Adaptation', value: 'Mobile-first' }
    ],
    liveDemoUrl: 'https://rjobs.dev',
    sourceCodeUrl: 'https://github.com/raigenstudios/rjobs',
    hasInteractiveDemo: true
  },
  {
    id: 'campuson',
    number: '03',
    title: 'CampusOn',
    tagline: 'Connecting campus needs with a purposeful digital experience.',
    category: 'Web Apps',
    description:
      'A campus-oriented digital product concept focused on making campus-related information and interactions easier to access through a modern web interface.',
    challenge:
      'Campus experiences can feel fragmented when users have to navigate disconnected information and workflows.',
    approach:
      'Prioritize intuitive navigation, structured information, and a clean interface built around campus users.',
    focus: ['Product UI', 'User experience', 'Web application development'],
    metrics: [
      { label: 'Info Hub Access', value: 'Single Click' },
      { label: 'Student Engagement', value: '+88%' },
      { label: 'Workflow Cohesion', value: 'Unified' }
    ],
    liveDemoUrl: 'https://campuson.network',
    sourceCodeUrl: 'https://github.com/raigenstudios/campuson',
    hasInteractiveDemo: true
  },
  {
    id: 'dznrdev',
    number: '04',
    title: 'DZNRDEV',
    tagline: 'Design that inspires. Digital experiences that perform.',
    category: 'Brand & Dev',
    description:
      'A design and development brand focused on creating polished digital experiences for businesses, from brand identity and marketing creatives to websites and landing pages.',
    challenge:
      'Businesses need a consistent digital presence that communicates their value and builds credibility.',
    approach:
      'Bring visual design, thoughtful user experience, and frontend development together to create cohesive brand experiences.',
    focus: ['Web design', 'Landing pages', 'Brand identity', 'Frontend development'],
    metrics: [
      { label: 'Brand Conversion Lift', value: '+42%' },
      { label: 'Design System Tokens', value: '100% unified' },
      { label: 'Lighthouse Score', value: '100/100' }
    ],
    liveDemoUrl: 'https://dznrdev.agency',
    sourceCodeUrl: 'https://github.com/raigenstudios/dznrdev',
    hasInteractiveDemo: true,
    accentSkyTint: true
  },
  {
    id: 'customai',
    number: '05',
    title: 'CustomAI',
    tagline: 'Multiple AI providers. One unified interface.',
    category: 'Tools',
    description:
      'A universal, browser-based AI frontend that brings multiple AI services into one streamlined experience, reducing the friction of switching between separate provider interfaces.',
    challenge:
      'Working across different AI services can mean juggling multiple interfaces and workflows.',
    approach:
      'Build a unified frontend that connects with multiple AI APIs, including OpenAI, Anthropic, Gemini, and Hugging Face.',
    focus: ['AI API integration', 'JavaScript', 'Interface engineering', 'Responsive UI'],
    metrics: [
      { label: 'Unified Providers', value: '4 Supported' },
      { label: 'Latency Overhead', value: '0ms direct' },
      { label: 'Context Switching', value: 'Zero tab sprawl' }
    ],
    liveDemoUrl: 'https://customai.tools',
    sourceCodeUrl: 'https://github.com/raigenstudios/customai',
    hasInteractiveDemo: true
  },
  {
    id: 'openqr',
    number: '06',
    title: 'OpenQR',
    tagline: 'Create QR codes. Keep it simple. Keep it private.',
    category: 'Tools',
    description:
      'A privacy-focused QR code generator designed to make creating and exporting QR codes straightforward, without requiring an account or adding watermarks.',
    challenge:
      'QR tools can introduce unnecessary friction through sign-up requirements, restrictive exports, and intrusive interfaces.',
    approach:
      'Build a lightweight, browser-based experience with instant QR generation, customization, and convenient downloads.',
    focus: ['HTML', 'CSS', 'JavaScript', 'Browser-based tools', 'Privacy-conscious UX'],
    metrics: [
      { label: 'Account Needed', value: 'None' },
      { label: 'Watermarks', value: 'Zero' },
      { label: 'Client-side Only', value: '100% private' }
    ],
    liveDemoUrl: 'https://openqr.tools',
    sourceCodeUrl: 'https://github.com/raigenstudios/openqr',
    hasInteractiveDemo: true
  }
];
