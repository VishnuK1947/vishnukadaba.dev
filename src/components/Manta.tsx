import { useEffect, useRef } from 'react';
import { REST_ANGLE, flapAt, noise, paintManta, poseManta, swayAt } from '../lib/manta';
import { playIntro } from '../lib/mantaIntro';

const SIZE = 200;
const FRAME_MS = 70;

/** The manta beside the name. It flaps slowly, and turns to characters near the cursor. */
export function Manta() {
  const restRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = restRef.current!;
    const c = canvas.getContext('2d')!;
    const page = document.documentElement;
    const styles = getComputedStyle(page);
    const color = styles.getPropertyValue('--manta').trim();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let lastDrawn = 0;

    const draw = (time: number) => {
      const near = pointer;
      c.setTransform(2, 0, 0, 2, 0, 0);
      c.clearRect(0, 0, SIZE, SIZE);
      paintManta(c, poseManta(REST_ANGLE, flapAt(time), swayAt(time)), {
        x: SIZE / 2,
        y: SIZE / 2,
        cell: 2,
        color,
        isGlyph: near
          ? (column, row) => Math.hypot(column * 2 - near.x, row * 2 - near.y) < 34 + noise(column, row) * 12
          : undefined,
      });
    };

    const idle = (time: number) => {
      if (time - lastDrawn > FRAME_MS && canvas.getBoundingClientRect().bottom > 0) {
        lastDrawn = time;
        draw(time);
      }
      frame = requestAnimationFrame(idle);
    };

    const rest = () => {
      canvas.style.visibility = '';
      // Draw right away: the intro clears its manta in this same frame, and waiting for the next one shows a gap.
      draw(still ? 0 : performance.now());
      if (!still) frame = requestAnimationFrame(idle);
    };

    const movePointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (still) draw(0);
    };
    const clearPointer = () => {
      pointer = null;
      if (still) draw(0);
    };
    canvas.addEventListener('pointermove', movePointer);
    canvas.addEventListener('pointerleave', clearPointer);

    // index.html adds this class before first paint when the intro should play.
    let stopIntro: (() => void) | undefined;
    if (page.classList.contains('intro')) {
      const box = canvas.getBoundingClientRect();
      canvas.style.visibility = 'hidden';
      page.dataset.introPlaying = 'true';
      stopIntro = playIntro({
        canvas: introRef.current!,
        target: { x: box.left + box.width / 2, y: box.top + box.height / 2 },
        color,
        ink: styles.getPropertyValue('--ink').trim(),
        onReveal: () => page.classList.remove('intro'),
        onLand: () => {
          delete page.dataset.introPlaying;
          rest();
        },
      });
    } else {
      rest();
    }

    return () => {
      stopIntro?.();
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', movePointer);
      canvas.removeEventListener('pointerleave', clearPointer);
    };
  }, []);

  return (
    <div className="relative h-[168px]">
      <canvas
        ref={restRef}
        width={SIZE * 2}
        height={SIZE * 2}
        role="img"
        aria-label="A dithered manta ray"
        className="absolute -left-7 -top-[26px] h-[200px] w-[200px]"
      />
      <canvas ref={introRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 h-full w-full" />
    </div>
  );
}
