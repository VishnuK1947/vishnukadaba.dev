import type { Card } from './cards';

interface SocialLink {
  href: string;
  label: string;
  card: Card;
}

export const socialLinks: SocialLink[] = [
  {
    href: 'https://github.com/VishnuK1947',
    label: 'github',
    card: {
      image: '/previews/github.jpg',
      imageKind: 'screenshot',
      description: 'My code and side projects.',
      caption: 'VishnuK1947',
    },
  },
  {
    href: 'https://x.com/vishnukadaba',
    label: 'x',
    card: {
      image: '/previews/x.jpg',
      imageKind: 'screenshot',
      description: 'Where I post.',
      caption: '@vishnukadaba',
    },
  },
  {
    href: 'https://www.linkedin.com/in/vishnu-swarup-kadaba/',
    label: 'linkedin',
    card: {
      image: '/previews/linkedin.jpg',
      imageKind: 'screenshot',
      description: 'My work history, in more detail.',
      caption: 'vishnu-swarup-kadaba',
    },
  },
  {
    href: 'mailto:vkadaba@usc.edu',
    label: 'email',
    card: {
      image: '/previews/email.svg',
      imageKind: 'logo',
      description: 'Say hello.',
      caption: 'vkadaba@usc.edu',
    },
  },
  {
    href: '/llms.txt',
    label: 'for agents',
    card: {
      image: '/previews/agents.jpg',
      imageKind: 'screenshot',
      description: 'My profile as plain text, for AI agents to read.',
      caption: 'llms.txt',
    },
  },
];
