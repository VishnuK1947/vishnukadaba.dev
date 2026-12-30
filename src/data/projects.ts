export interface Project {
  name: string;
  tagline?: string;
  /** Short form of the achievement, for the row. */
  note: string;
  description: string;
  url: string;
  image: string;
  achievement?: string;
}

export const projects: Project[] = [
  {
    name: 'Cortex',
    tagline: 'Runs teams of AI agents in parallel',
    note: '1st, Anthropic Hackathon',
    description: 'Launches task-based agents in parallel to finish complex work, securely.',
    url: 'https://devpost.com/software/claude-cortex',
    image: '/previews/cortex.jpg',
    achievement: 'Anthropic Hackathon 1st Place',
  },
  {
    name: 'Intervene',
    tagline: 'An AI agent for your operating system',
    note: '1st, 8VC x Llama',
    description: 'Takes over your computer and finishes tasks for you.',
    url: 'https://intervene-smoky.vercel.app',
    image: '/previews/intervene.jpg',
    achievement: '8VC x Llama Hackathon 1st Place',
  },
  {
    name: 'Mirage',
    tagline: 'An AI ad studio on a canvas',
    note: 'Built for fun',
    description: 'Turns product context into ads you can edit by talking.',
    url: 'https://trymirage.vercel.app/',
    image: '/previews/mirage.jpg',
    achievement: 'Built for fun',
  },
  {
    name: 'Vector',
    tagline: 'An AI copilot inside your product',
    note: 'Lavalab winner',
    description: 'Helps people get things done inside an app, not just find help.',
    url: 'https://usevector.vercel.app',
    image: '/previews/vector.jpg',
    achievement: 'Lavalab Demo Day Winner',
  },
  {
    name: 'IdeaVine',
    tagline: 'Mind maps you can talk to',
    note: '1000+ users',
    description: 'Think out loud and watch it become a mind map.',
    url: 'https://useideavine.com',
    image: '/previews/ideavine.jpg',
    achievement: '1000+ active users',
  },
  {
    name: 'Handover',
    tagline: 'Writes docs for your codebase',
    note: 'SEP winner',
    description: 'Reads a codebase and writes the documentation for it.',
    url: 'https://www.linkedin.com/company/stealth-startup-careers/posts/?feedView=all',
    image: '/previews/handover.jpg',
    achievement: 'SEP Demo Day Winner',
  },
  {
    name: 'PalmLabs',
    tagline: 'Learn sign language in the browser',
    note: '1st, HackMIT track',
    description: 'Computer vision that watches your hands and teaches you ASL.',
    url: 'https://www.youtube.com/watch?v=Exxy5Efu1_k',
    image: '/previews/palmlabs.jpg',
    achievement: 'HackMIT Education Track 1st Place',
  },
  {
    name: 'Capyble',
    tagline: 'An AI focus companion',
    note: 'LAHacks winner',
    description: 'Watches your screen and your to-do list, and keeps you on track.',
    url: 'https://www.youtube.com/watch?v=wMT5xClvbP8',
    image: '/previews/capyble.jpg',
    achievement: 'LAHacks Winner',
  },
  {
    name: 'NightShift',
    tagline: 'A coding agent that tests its work',
    note: 'YC Hackathon',
    description: 'Builds and tests changes in a sandbox, then opens a pull request.',
    url: 'https://www.youtube.com/watch?v=CyjmEA6L1G0',
    image: '/previews/nightshift.jpg',
    achievement: 'YC Hackathon',
  },
  {
    name: 'Folio',
    tagline: 'Copy trades from proven investors',
    note: '100+ users',
    description: 'Follow investors with verified results. Both sides are rewarded.',
    url: 'https://runfolio.vercel.app/',
    image: '/previews/folio.jpg',
    achievement: '100+ active users',
  },
  {
    name: 'Fleet Commander',
    tagline: 'Replayable deployments, run by agents',
    note: 'Finalist',
    description: 'Agents run your deployments, and you can replay every step.',
    url: 'https://www.loom.com/share/862d49bd4d85453b9385c11c0c5c977b?sid=a57307e6-e708-4d4c-80bb-15cf66ce3934',
    image: '/previews/fleet-commander.jpg',
    achievement: 'Agentic AI Hackathon Finalist',
  },
  {
    name: 'Vibe',
    tagline: 'Ads from research to video',
    note: 'Finalist',
    description: 'Agents that go from market research to a finished video ad.',
    url: 'https://adk-adgen.vercel.app/',
    image: '/previews/vibe.jpg',
    achievement: 'Google Hackathon Finalist',
  },
  {
    name: 'Athledger',
    tagline: 'Athletes own their data',
    note: 'Finalist',
    description: 'Athletes store, manage and earn from their performance data.',
    url: 'https://www.youtube.com/watch?v=qeJAKmePK7s',
    image: '/previews/athledger.jpg',
    achievement: 'HackSC Blockchain Finalist',
  },
  {
    name: 'ML for Cheiloscopic Analysis',
    note: 'Patented',
    description: 'A neural network that estimates age and gender from lip patterns.',
    url: 'https://github.com/VishnuK1947',
    image: '/previews/cnn.jpg',
    achievement: 'Patented',
  },
];
