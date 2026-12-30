// The dithered manta ray: drawn small in grays, then turned into dots or characters.

export const GRID = 100;
export const REST_ANGLE = -0.42;

const FONT = 'Menlo, Consolas, "Zen Maru Gothic", monospace';
const RAMP = '.:-=+*マンタ#%@';
const FAINT = 0.45;

// 8x8 ordered dithering thresholds, 0 to 1.
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map(value => (value + 0.5) / 64);

export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

// Stable noise, so a cell scatters the same way on every frame.
export function noise(a: number, b = 0) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export const flapAt = (time: number) => Math.cos((time / 4600) * Math.PI * 2);
export const swayAt = (time: number) => Math.sin((time / 3700) * Math.PI * 2);

export const glyph = (value: number) => RAMP[Math.min(RAMP.length - 1, Math.floor(value * RAMP.length))];

let sheet: CanvasRenderingContext2D | null = null;

function getSheet() {
  if (!sheet) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = GRID;
    sheet = canvas.getContext('2d', { willReadFrequently: true })!;
  }
  return sheet;
}

const gray = (value: number) => {
  const channel = Math.floor(clamp(value) * 255);
  return `rgb(${channel},${channel},${channel})`;
};

/** Draws one pose and returns its pixels. Brightness is how much ink a cell gets. */
export function poseManta(angle: number, flap: number, sway: number) {
  const g = getSheet();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#000';
  g.fillRect(0, 0, GRID, GRID);
  g.translate(GRID / 2, GRID / 2);
  g.rotate(angle);
  g.scale(0.1714, 0.1714);

  // Tail
  const tailX = (u: number) => sway * 46 * u * u;
  const segments = 16;
  g.lineCap = 'round';
  g.strokeStyle = gray(0.95);
  for (let i = 0; i < segments; i++) {
    const from = i / segments;
    const to = (i + 1) / segments;
    g.lineWidth = mix(13, 6, from);
    g.beginPath();
    g.moveTo(tailX(from), 92 + from * 180);
    g.lineTo(tailX(to), 92 + to * 180);
    g.stroke();
  }

  const lift = -flap * 24;
  for (const side of [-1, 1]) {
    const x = (value: number) => side * value * (1 - (0.09 * (1 - flap)) / 2);

    // Wing
    const shade = g.createLinearGradient(0, 0, x(205), 30 + lift);
    shade.addColorStop(0, gray(1));
    shade.addColorStop(0.3, gray(0.8));
    shade.addColorStop(0.72, gray(0.4 - flap * 0.1));
    shade.addColorStop(1, gray(0.92));
    g.fillStyle = shade;
    g.beginPath();
    g.moveTo(0, -64);
    g.bezierCurveTo(x(26), -66, x(46), -62, x(64), -46);
    g.bezierCurveTo(x(112), -40 + lift * 0.3, x(172), -20 + lift * 0.8, x(207), 50 + lift);
    g.bezierCurveTo(x(158), 20 + lift * 0.8, x(100), 30 + lift * 0.2, x(64), 62);
    g.bezierCurveTo(x(42), 88, x(18), 100, 0, 104);
    g.closePath();
    g.fill();

    // Horn
    g.fillStyle = gray(1);
    g.beginPath();
    g.moveTo(side * 16, -58);
    g.bezierCurveTo(side * 16, -84, side * 30, -98, side * 17, -116);
    g.bezierCurveTo(side * 46, -108, side * 52, -78, side * 46, -52);
    g.fill();

    // Pale shoulder patch
    g.fillStyle = gray(0.1);
    g.beginPath();
    g.moveTo(x(30), -40);
    g.bezierCurveTo(x(62), -38, x(90), -24 + lift * 0.2, x(100), 4 + lift * 0.3);
    g.bezierCurveTo(x(70), -8, x(46), -12, x(25), -14);
    g.fill();
  }

  return g.getImageData(0, 0, GRID, GRID).data;
}

interface PaintOptions {
  x: number;
  y: number;
  /** Size of one dot in CSS pixels. */
  cell: number;
  color: string;
  /** Whether the cell at this grid position is a character instead of dots. */
  isGlyph?: (column: number, row: number) => boolean;
  /** 0 to 1 while loose characters drift into place. */
  gather?: number;
}

export function paintManta(
  c: CanvasRenderingContext2D,
  pixels: Uint8ClampedArray,
  { x, y, cell, color, isGlyph, gather }: PaintOptions,
) {
  const left = Math.round(x - (GRID / 2) * cell);
  const top = Math.round(y - (GRID / 2) * cell);
  const ink = (column: number, row: number) => pixels[4 * (row * GRID + column)] / 255;
  c.fillStyle = color;

  if (gather === undefined) {
    for (let row = 0; row < GRID; row++) {
      for (let column = 0; column < GRID; column++) {
        const value = ink(column, row);
        if (value <= 0.03 || value * 0.96 <= BAYER[(row & 7) * 8 + (column & 7)]) continue;
        if (isGlyph?.(column - (column % 2), row - (row % 2))) continue;
        // Snap both edges to whole pixels so neighbouring dots never leave seams.
        const x0 = Math.round(left + column * cell);
        const y0 = Math.round(top + row * cell);
        c.fillRect(x0, y0, Math.round(left + (column + 1) * cell) - x0, Math.round(top + (row + 1) * cell) - y0);
      }
    }
  }
  if (!isGlyph) return;

  // Each character covers a 2x2 block of dots.
  setGlyphFont(c, Math.max(8, 2 * cell));
  for (let row = 0; row < GRID; row += 2) {
    for (let column = 0; column < GRID; column += 2) {
      const value = (ink(column, row) + ink(column + 1, row) + ink(column, row + 1) + ink(column + 1, row + 1)) / 4;
      if (value < 0.07 || !isGlyph(column, row)) continue;
      let glyphX = left + (column + 1) * cell;
      let glyphY = top + (row + 1) * cell;
      let alpha = value > 0.42 ? 1 : FAINT;
      if (gather !== undefined) {
        const delay = noise(column, row);
        const loose = 1 - easeOut(clamp((gather - delay * 0.35) / 0.65));
        alpha *= clamp(gather * 4 - delay * 2);
        glyphX += (noise(column + 3, row) - 0.5) * cell * 90 * loose;
        glyphY += ((noise(column, row + 7) - 0.5) * cell * 60 + cell * 10) * loose;
      }
      if (alpha <= 0) continue;
      c.globalAlpha = alpha;
      c.fillText(glyph(value), glyphX, glyphY);
    }
  }
  c.globalAlpha = 1;
}

export function setGlyphFont(c: CanvasRenderingContext2D, size: number) {
  c.font = `${size}px ${FONT}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
}
