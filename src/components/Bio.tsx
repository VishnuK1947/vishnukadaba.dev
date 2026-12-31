import type { ReactNode } from 'react';
import { portrait, projectRows, workRows } from '../data/cards';
import { BrandName } from './BrandName';
import { CardLink, CardText } from './HoverCard';
import { Manta } from './Manta';

const rows = [...workRows, ...projectRows];

/** Links a name in the bio to the same place, with the same card, as its row below. */
function BioLink({ row: name, children = name }: { row: string; children?: ReactNode }) {
  const row = rows.find(item => item.name === name)!;
  return (
    <CardLink
      href={row.link}
      card={row.card}
      className="border-b border-line transition-colors hover:border-manta hover:text-manta focus-visible:text-manta"
    >
      {children}
    </CardLink>
  );
}

export function Bio() {
  return (
    <section id="about" className="band">
      <Manta />
      <div className="reveal mt-6 space-y-6 lowercase page:mt-0">
        <h1 className="text-xl leading-8 tracking-[0.08em]">
          <CardText card={portrait} className="transition-colors hover:text-manta">
            Vishnu Kadaba
          </CardText>
        </h1>
        <p>Based in Los Angeles. Senior studying CECS at USC on a full merit scholarship.</p>
        <p>
          I've worked in engineering at{' '}
          <BioLink row="Google">
            <BrandName name="Google" />
          </BioLink>
          ,{' '}
          <BioLink row="Lemma">
            <BrandName name="Lemma" />
          </BioLink>
          , and{' '}
          <BioLink row="Expedia Group">
            <BrandName name="Expedia" />
          </BioLink>
          . I've also built products like <BioLink row="Vector" /> and{' '}
          <BioLink row="IdeaVine" /> for thousands of users.
        </p>
        <p>
          I grew up building ramps and railings at home: you notice what makes a day harder, fix it, and everyone
          forgets it was ever there. What you pay attention to becomes what you build. My mission is to build and invest
          in things you can put your whole weight on, that leave behind ma (<span lang="ja">間</span>), the space they
          open up.
        </p>
      </div>
    </section>
  );
}
