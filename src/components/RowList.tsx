import { useEffect, useState } from 'react';
import type { Row } from '../data/cards';
import { AsciiBorder } from './AsciiBorder';
import { CardContent, CardLink } from './HoverCard';

interface RowListProps {
  rows: Row[];
  visibleCount?: number;
  /** On touch, a tap opens the card under its row, until that row is tapped again, instead of following the link. */
  expandOnTap?: boolean;
}

/** Rows that link out and open a card on hover. */
export function RowList({ rows, visibleCount = rows.length, expandOnTap = false }: RowListProps) {
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggle = (name: string) =>
    setExpanded(names => (names.includes(name) ? names.filter(other => other !== name) : [...names, name]));

  useEffect(() => {
    rows.slice(0, visibleCount).forEach(row => {
      new Image().src = row.card.image;
    });
  }, [rows, visibleCount]);

  return (
    <ul>
      {rows.map((row, index) => (
        <li key={row.name} hidden={index >= visibleCount}>
          <CardLink
            href={row.link}
            card={row.card}
            className="group grid grid-cols-[1fr_auto] gap-x-3 leading-[48px] page:grid-cols-[120px_1fr_auto] page:gap-x-6 page:leading-[40px]"
            onTap={expandOnTap ? () => toggle(row.name) : undefined}
          >
            <span
              className={`whitespace-nowrap transition-colors group-hover:text-manta group-focus-visible:text-manta ${
                row.detail ? '' : 'page:col-span-2'
              }`}
            >
              {row.name}
            </span>
            {row.detail && (
              <span className="hidden whitespace-nowrap lowercase text-stone page:inline">{row.detail}</span>
            )}
            <span className="whitespace-nowrap text-right text-xs lowercase leading-[inherit] text-stone">
              {row.note}
            </span>
          </CardLink>
          {expanded.includes(row.name) && (
            <div className="card relative mb-5 mt-1 max-w-[360px]">
              <CardContent card={row.card} />
              <AsciiBorder />
              <a href={row.link} target="_blank" rel="noopener noreferrer" className="block leading-[44px] text-manta">
                visit
              </a>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
