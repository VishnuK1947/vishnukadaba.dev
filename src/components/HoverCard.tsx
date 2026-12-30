import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import type { Card } from '../data/cards';
import { AsciiBorder } from './AsciiBorder';

const EDGE = 16;

interface CardControls {
  open: (card: Card, anchor: HTMLElement) => void;
  close: () => void;
}

const CardContext = createContext<CardControls | null>(null);

// The card is measured before paint in the browser; the server has no layout to measure.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const isTouch = () => window.matchMedia('(hover: none)').matches;

export function CardContent({ card }: { card: Card }) {
  return (
    <>
      {card.imageKind === 'logo' ? (
        <div className="flex h-24 items-center justify-center bg-paper">
          <img src={card.image} alt="" className="h-12 w-12 rounded-lg object-contain" />
        </div>
      ) : (
        <img src={card.image} alt="" className="w-full" />
      )}
      {card.description && <p className="mt-3 lowercase">{card.description}</p>}
      {card.caption && <p className="mt-1.5 lowercase text-manta first-of-type:mt-3">{card.caption}</p>}
    </>
  );
}

/** The page column, plus the one card that every CardLink inside it shares. */
export function HoverCardPage({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // The last card stays in place while it fades out.
  const [shown, setShown] = useState<{ card: Card; anchor: HTMLElement } | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const controls = useMemo<CardControls>(
    () => ({
      open: (card, anchor) => {
        setShown({ card, anchor });
        setIsOpen(true);
      },
      close: () => setIsOpen(false),
    }),
    [],
  );

  const placeCard = useCallback(() => {
    if (!isOpen || !shown) return;
    const page = pageRef.current!.getBoundingClientRect();
    const anchor = shown.anchor.getBoundingClientRect();
    const card = cardRef.current!;
    const lowest = window.innerHeight - EDGE - card.offsetHeight;
    // Beside the page, stay level with the link but on screen. Over the page, never cover the link.
    const beside = card.getBoundingClientRect().left >= page.right;
    const over = anchor.bottom > lowest ? anchor.top - card.offsetHeight : anchor.bottom;
    const top = beside ? Math.max(EDGE, Math.min(anchor.top, lowest)) : over;
    card.style.top = `${top - page.top}px`;
  }, [isOpen, shown]);

  useBrowserLayoutEffect(placeCard, [placeCard]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    // Touch has no hover to leave, so any new touch closes the card.
    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <CardContext.Provider value={controls}>
      <main ref={pageRef} className="page-column">
        {children}
        {/* A picture sets the card's height once it loads, so place the card again then. */}
        <div
          ref={cardRef}
          aria-hidden="true"
          className={`card card-floating ${isOpen ? 'is-open' : ''}`}
          onLoadCapture={placeCard}
        >
          {shown && <CardContent card={shown.card} />}
          {shown && isOpen && <AsciiBorder key={shown.card.image} />}
        </div>
      </main>
    </CardContext.Provider>
  );
}

interface CardLinkProps {
  href: string;
  card: Card;
  className?: string;
  /** Replaces following the link on touch screens, which can't hover. */
  onTap?: () => void;
  children: ReactNode;
}

/** A link that opens its card on hover or keyboard focus. */
export function CardLink({ href, card, className, onTap, children }: CardLinkProps) {
  const { open, close } = useContext(CardContext)!;

  const handleClick = (event: MouseEvent) => {
    if (!onTap || !isTouch()) return;
    event.preventDefault();
    onTap();
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onPointerEnter={event => {
        if (event.pointerType !== 'touch' && !isTouch()) open(card, event.currentTarget);
      }}
      onPointerLeave={close}
      onFocus={event => {
        if (event.currentTarget.matches(':focus-visible') && !isTouch()) open(card, event.currentTarget);
      }}
      onBlur={close}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

/** Text that opens a card but doesn't link anywhere. On touch, a tap opens it. */
export function CardText({ card, className, children }: Omit<CardLinkProps, 'href' | 'onTap'>) {
  const { open, close } = useContext(CardContext)!;

  useEffect(() => {
    new Image().src = card.image;
  }, [card]);

  return (
    <span
      className={className}
      onPointerEnter={event => {
        if (event.pointerType !== 'touch') open(card, event.currentTarget);
      }}
      onPointerLeave={close}
      onClick={event => open(card, event.currentTarget)}
    >
      {children}
    </span>
  );
}
