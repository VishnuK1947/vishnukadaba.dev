import { useLayoutEffect, useRef } from 'react';
import { clamp, glyph, noise, setGlyphFont } from '../lib/manta';

const DURATION_MS = 700;
const STEP_MS = 50;
/** Room around the card for characters that sit on its edge. */
const MARGIN = 8;
const SPACING = 7;

/** Draws the border of the card around it in characters, which settle into the plain line. */
export function AsciiBorder() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current!;
    const card = canvas.parentElement!;
    const c = canvas.getContext('2d')!;
    const styles = getComputedStyle(card);
    const color = styles.getPropertyValue('--manta').trim();
    const line = styles.getPropertyValue('--line').trim();
    const density = Math.min(2, window.devicePixelRatio || 1);
    let startedAt: number | null = null;
    let frame = 0;

    const draw = (elapsed: number) => {
      // Measured every time, because the card grows when its picture loads.
      const width = card.offsetWidth - 1;
      const height = card.offsetHeight - 1;
      canvas.width = (width + 1 + 2 * MARGIN) * density;
      canvas.height = (height + 1 + 2 * MARGIN) * density;
      canvas.style.width = `${canvas.width / density}px`;
      canvas.style.height = `${canvas.height / density}px`;
      c.scale(density, density);
      c.translate(MARGIN + 0.5, MARGIN + 0.5);
      setGlyphFont(c, 9);

      const half = width + height;
      const count = Math.round(half / SPACING);
      const step = half / count;
      const tick = Math.floor(elapsed / STEP_MS);
      // Two ends leave the top left corner and meet at the bottom right.
      for (const side of [0, 1]) {
        const point = (distance: number) => {
          const first = side === 0 ? width : height;
          const along = Math.min(distance, first);
          const across = Math.max(0, distance - first);
          return side === 0 ? [along, across] : [across, along];
        };
        for (let i = 0; i < count; i++) {
          const start = (i / count) * 0.55 + noise(i, side) * 0.1;
          const age = clamp((elapsed / DURATION_MS - start) / 0.35);
          if (age <= 0) continue;
          if (age > 0.5) {
            const [x0, y0] = point(i * step);
            const [x1, y1] = point((i + 1) * step);
            const corner = point(side === 0 ? width : height);
            c.globalAlpha = 1;
            c.strokeStyle = line;
            c.beginPath();
            c.moveTo(x0, y0);
            if (x0 !== x1 && y0 !== y1) c.lineTo(corner[0], corner[1]);
            c.lineTo(x1, y1);
            c.stroke();
          }
          if (age >= 1) continue;
          const [x, y] = point((i + 0.5) * step);
          // Step the fade so it feels like characters, not smoke.
          c.globalAlpha = Math.ceil((1 - age) * 4) / 4;
          c.fillStyle = color;
          c.fillText(glyph(clamp((1 - age) * 0.8 + noise(i + tick, side) * 0.3, 0, 0.99)), x, y);
        }
      }
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      card.style.borderColor = '';
      canvas.width = 0;
    };

    const animate = (now: number) => {
      startedAt ??= now;
      const elapsed = now - startedAt;
      if (elapsed >= DURATION_MS) return stop();
      draw(elapsed);
      frame = requestAnimationFrame(animate);
    };

    card.style.borderColor = 'transparent';
    frame = requestAnimationFrame(animate);
    return stop;
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute -left-[9px] -top-[9px]" />;
}
