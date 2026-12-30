const BRANDS = {
  Google: { font: 'Google Sans', colors: ['#4285f4', '#ea4335', '#fbbc05', '#4285f4', '#34a853', '#ea4335'] },
  // Lemma and Expedia use paid typefaces (Britti Sans, Centra No2), so these are close free ones.
  Lemma: { font: 'Hanken Grotesk', colors: ['#755cfe'] },
  Expedia: { font: 'Figtree', colors: ['#000099'] },
};

// Letter height of Zen Maru Gothic, so every name looks the same size as the text around it.
const PAGE_X_HEIGHT = 0.479;

/** A company's name in its own colors and typeface. One color covers the whole name; more go letter by letter. */
export function BrandName({ name }: { name: keyof typeof BRANDS }) {
  const { font, colors } = BRANDS[name];
  const parts = colors.length === 1 ? [name] : [...name];
  return (
    <span className="font-medium" style={{ fontFamily: `"${font}", sans-serif`, fontSizeAdjust: PAGE_X_HEIGHT }}>
      {parts.map((part, index) => (
        <span key={index} style={{ color: colors[index] }}>
          {part}
        </span>
      ))}
    </span>
  );
}
