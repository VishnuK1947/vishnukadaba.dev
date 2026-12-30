import { useState } from 'react';
import { projectRows } from '../data/cards';
import { RowList } from './RowList';
import { Section } from './Section';

const INITIAL_COUNT = 6;

export function Projects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id="projects" label="projects">
      <RowList rows={projectRows} visibleCount={expanded ? projectRows.length : INITIAL_COUNT} expandOnTap />
      <button
        type="button"
        data-more
        aria-expanded={expanded}
        className="label transition-colors hover:text-manta"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'fewer' : `${projectRows.length - INITIAL_COUNT} more`}
      </button>
    </Section>
  );
}
