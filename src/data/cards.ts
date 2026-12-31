import { projects } from './projects';
import { workExperience } from './workExperience';

/** What a hover card shows. */
export interface Card {
  image: string;
  /** Logos sit centered at their own size; pictures show whole, at the card's width. */
  imageKind: 'logo' | 'screenshot';
  description?: string;
  caption?: string;
}

/** One line in the work or projects list. */
export interface Row {
  name: string;
  detail?: string;
  note: string;
  link: string;
  hideVisit?: boolean;
  card: Card;
}

/** The photo behind the name at the top. */
export const portrait: Card = { image: '/previews/vishnu.jpg', imageKind: 'screenshot' };

/** The idea behind the last line of the bio. */
export const yoNoBi = {
  link: 'https://souworldjapan.com/blogs/philosophy/yo-no-bi-japanese-philosophy-beauty-function-mingei',
  card: { image: '/previews/yo-no-bi.jpg', imageKind: 'screenshot', caption: 'yo no bi (用の美)' } satisfies Card,
};

export const workRows: Row[] = workExperience.map(item => ({
  name: item.company,
  detail: item.role,
  note: item.period,
  link: item.link,
  card: { image: item.logo, imageKind: 'logo', description: item.description },
}));

export const projectRows: Row[] = projects.map(project => ({
  name: project.name,
  detail: project.tagline,
  note: project.note,
  link: project.url,
  hideVisit: project.hideVisit,
  card: {
    image: project.image,
    imageKind: 'screenshot',
    description: project.description,
    caption: project.achievement,
  },
}));
