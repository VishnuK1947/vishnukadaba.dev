import { socialLinks } from '../data/socialLinks';
import { CardLink } from './HoverCard';

export function SocialLinks() {
  return (
    <footer id="links" className="band reveal !mb-0">
      <div className="label flex flex-wrap gap-x-6 page:col-start-2">
        {socialLinks.map(link => (
          <CardLink
            key={link.label}
            href={link.href}
            card={link.card}
            className="transition-colors hover:text-manta focus-visible:text-manta"
          >
            {link.label}
          </CardLink>
        ))}
      </div>
    </footer>
  );
}
