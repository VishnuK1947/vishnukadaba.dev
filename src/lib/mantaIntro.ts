import {
  REST_ANGLE,
  clamp,
  flapAt,
  glyph,
  mix,
  noise,
  paintManta,
  poseManta,
  setGlyphFont,
  swayAt,
} from './manta';

const GATHER_MS = 800;
const GLIDE_START_MS = 1900;
const LAND_MS = GLIDE_START_MS + 1400;
const REVEAL_MS = GLIDE_START_MS + 650;
const TRAIL_MS = 850;
const END_MS = LAND_MS + 1000;
const WIDE = 700;
const BRUSH_FONT = '64px "Yuji Boku"';
const NAME = 'マンタ';
const CAPTION = 'manta';
const CAPTION_FONT = '14px "Zen Maru Gothic"';

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

interface IntroOptions {
  canvas: HTMLCanvasElement;
  /** Where the manta comes to rest, in viewport pixels. */
  target: { x: number; y: number };
  color: string;
  ink: string;
  /** The page behind can fade in. */
  onReveal: () => void;
  /** The resting manta takes over. */
  onLand: () => void;
}

interface TrailMark {
  x: number;
  y: number;
  born: number;
  character: string;
  size: number;
}

/** Characters gather into a manta, which glides home and leaves a trail. Returns a cleanup function. */
export function playIntro({ canvas, target, color, ink, onReveal, onLand }: IntroOptions) {
  const c = canvas.getContext('2d')!;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const density = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * density;
  canvas.height = height * density;

  const startCell = width < WIDE ? 3 : 6;
  const start = { x: width * 0.5, y: height * 0.54 };
  const bend = { x: mix(start.x, target.x, 0.62), y: start.y - height * 0.02 };
  const trail: TrailMark[] = [];
  let seed = 1;
  let frame = 0;
  let startedAt: number | null = null;
  let revealed = false;
  let landed = false;
  let stopped = false;

  const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
  const removeSkip = () => skipEvents.forEach(name => window.removeEventListener(name, skip));

  function reveal() {
    if (revealed) return;
    revealed = true;
    onReveal();
  }

  function land() {
    if (landed) return;
    landed = true;
    removeSkip();
    reveal();
    onLand();
  }

  function stop() {
    stopped = true;
    cancelAnimationFrame(frame);
    removeSkip();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
  }

  function skip() {
    land();
    stop();
  }

  function drawManta(now: number, elapsed: number) {
    const glide = easeInOut(clamp((elapsed - GLIDE_START_MS) / (LAND_MS - GLIDE_START_MS)));
    const left = 1 - glide;
    const along = (axis: 'x' | 'y') =>
      left * left * start[axis] + 2 * left * glide * bend[axis] + glide * glide * target[axis];
    const x = along('x');
    const y = along('y');
    const cell = mix(startCell, 2, glide);
    const angle = REST_ANGLE - 0.42 * Math.sin(glide * Math.PI) + left * 0.12;
    const heading = { x: Math.sin(angle), y: -Math.cos(angle) };

    // Characters harden into dots from the nose back.
    const front = clamp((glide - 0.06) / 0.6);
    const isGlyph = (column: number, row: number) =>
      ((column - 50) * heading.x + (row - 50) * heading.y) / 42 + (noise(column, row) - 0.5) * 0.7 < 1.5 - front * 3;

    const flap = mix(Math.cos((elapsed / 620) * Math.PI), flapAt(now), glide);
    paintManta(c, poseManta(angle, flap, swayAt(now)), {
      x,
      y,
      cell,
      color,
      isGlyph: glide < 0.7 ? isGlyph : undefined,
      gather: elapsed < GLIDE_START_MS ? clamp(elapsed / GATHER_MS) : undefined,
    });

    if (glide > 0.02 && glide < 0.93) {
      for (let i = 0; i < 5; i++) {
        const back = cell * (8 + noise(seed++) * 30);
        const across = (noise(seed++) - 0.5) * cell * 50;
        trail.push({
          x: x - heading.x * back - heading.y * across,
          y: y - heading.y * back + heading.x * across,
          born: now,
          character: glyph(noise(seed++)),
          size: 7 + cell * 1.1,
        });
      }
    }
  }

  function drawWords(elapsed: number) {
    const alpha = clamp((elapsed - 250) / 300) * (1 - clamp((elapsed - GLIDE_START_MS - 100) / 350));
    if (alpha <= 0 || width < WIDE) return;
    c.globalAlpha = alpha;
    c.fillStyle = ink;
    c.font = `${BRUSH_FONT}, serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const x = start.x + startCell * 52;
    [...NAME].forEach((character, i) => c.fillText(character, x, start.y + (i - 1) * 72));
    c.font = `${CAPTION_FONT}, sans-serif`;
    c.fillText(CAPTION, x, start.y + 130);
    c.globalAlpha = 1;
  }

  function drawTrail(now: number) {
    c.fillStyle = color;
    for (const mark of trail) {
      const age = (now - mark.born) / TRAIL_MS;
      if (age >= 1) continue;
      // Step the fade so it feels like characters, not smoke.
      c.globalAlpha = (Math.ceil((1 - age) * 4) / 4) * (age < 0.35 ? 0.8 : 0.4);
      setGlyphFont(c, mark.size);
      c.fillText(mark.character, mark.x, mark.y + age * 10);
    }
    c.globalAlpha = 1;
  }

  function step(now: number) {
    startedAt ??= now;
    const elapsed = now - startedAt;
    c.setTransform(density, 0, 0, density, 0, 0);
    c.clearRect(0, 0, width, height);

    if (elapsed < LAND_MS) {
      drawManta(now, elapsed);
      drawWords(elapsed);
    } else {
      land();
    }
    if (elapsed > REVEAL_MS) reveal();
    drawTrail(now);

    if (elapsed < END_MS) frame = requestAnimationFrame(step);
    else stop();
  }

  skipEvents.forEach(name => window.addEventListener(name, skip, { passive: true }));

  // Give the fonts a moment, but never hold the intro for it.
  const begin = () => {
    if (!stopped) frame = requestAnimationFrame(step);
  };
  Promise.race([
    Promise.all([document.fonts.load(BRUSH_FONT, NAME), document.fonts.load(CAPTION_FONT, CAPTION)]),
    new Promise(resolve => setTimeout(resolve, 600)),
  ]).then(begin, begin);

  return stop;
}
