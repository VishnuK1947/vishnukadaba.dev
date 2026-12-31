# Design

One calm page with a manta ray. Lots of white space, one typeface, one accent color. The detail stays
hidden until you ask for it.

## Principles

- **Ma (間), meaningful emptiness.** Empty space is part of the design, not what's left over. It gives each
  thing room to be noticed and sets the pace of the page. Before filling a gap, ask what the gap is doing.
- **Quiet first.** Rows are short. Pictures and descriptions live in cards that open on hover or tap.
- **One accent.** The manta's teal is the only accent. Brand colors appear only on company names in the bio
  and inside cards.
- **Dots and characters.** The manta, the intro, the card borders and the favicon all share the same dither
  or ASCII look. Nothing else is decorated.
- **Never in the way.** The intro can be skipped, and the page works without JavaScript, without motion
  and for AI agents.
- **Japanese only where it means something.** The site uses two words: マンタ, "manta", in the intro
  and 用の美, "yo no bi" (beauty in use), in a card in the bio.

## Color

Defined in `src/index.css` and exposed as Tailwind colors. To change the accent, change `--manta`; the
favicon has its own copy of the color.

| Token | Value | Used for |
| --- | --- | --- |
| `ink` | `#4c4833` | Text |
| `stone` | `#757058` | Labels, taglines, dates, notes |
| `line` | `#dedbcf` | Card borders, bio link underlines |
| `paper` | `#f7f6f1` | Background behind logos in cards |
| `manta` | `#17696e` | The manta, hover and focus, captions, "visit" |

The page background is white. There is no dark mode; only the favicon adapts.

## Type

Zen Maru Gothic, regular weight, in three sizes:

| Size | Used for |
| --- | --- |
| 20px | The name |
| 14px | Body text and rows |
| 12px | Labels, notes, cards |

- Letter spacing is 0.03em for body text, 0.08em for the name and 0.2em for labels.
- The bio, row details, notes, card descriptions and captions are shown in lowercase with CSS, so write
  them in normal case in the source. Labels are written in lowercase. Row names keep their case.
- Company names in the bio use their own colors and typeface (`BrandName.tsx`): Google in Google Sans,
  Lemma in Hanken Grotesk and Expedia in Figtree. The last two stand in for paid typefaces.
  `font-size-adjust` keeps them the same visual size as the text around them.
- The brand fonts and the intro's brush font (Yuji Boku) load only the letters they need. Adding a company
  or changing the intro word means updating the `text=` part of the font links in `index.html`.

## Layout

A label column on the left and content on the right. The manta takes the label column beside the bio.

| Screen | Column | Space between sections |
| --- | --- | --- |
| Below 792px | Full width, 24px sides, stacked | 72px |
| 792px (`page`) | 744px: 144px label, 72px gap, content | 104px |
| 1068px (`aside`) | Same, with room for the card on the right | 104px |
| 1140px (`roomy`) | 816px, with a 144px gap | 104px |

The column is centered, but moves left when it has to so the card fits beside it. Rows are 40px tall, or
48px below 792px, where taglines are hidden.

## Rows and cards

A row is a name, a short detail and a note on the right. Projects show 6 rows and a "more" button.

A card is a white box with a 1px `line` border, 12px padding and square corners. It holds a picture or
logo, a description and an optional caption.

- Pictures keep their own shape and are never cropped by the card.
- Logos are 48px on a 96px tall `paper` background.
- Text blocks are 6px apart, and 12px below the picture.

| | Mouse or keyboard | Touch |
| --- | --- | --- |
| Work and projects | Card opens beside the column; click follows the link | Card opens under the row and stays open until the row is tapped again |
| Links in the bio and footer | Card opens; click follows the link | Goes straight to the link |
| The name | Photo card opens | Tap opens the photo; tapping elsewhere closes it |

- The floating card is 240px wide and stays on screen. Without room beside the column it sits over the
  page, but never over its own link. Escape closes it.
- On touch, an underlined "visit" follows the link. Set `hideVisit` on a project that has no page of its own.

## The manta

Drawn in code on a 100 × 100 grid (`src/lib/manta.ts`), then turned into dots with an 8 × 8 ordered dither.
Each dot is 2px. It flaps slowly, and turns into characters near the cursor.

The characters, from light to dark, are `.:-=+*マンタ#%@`.

### Intro

Characters gather into a large manta, with マンタ in brush script and a small "manta" beside it. The manta
then glides to its place next to the bio, hardening into dots and leaving a trail of characters.

| Time | What happens |
| --- | --- |
| 0s | Characters gather |
| 1.9s | The glide starts |
| 2.55s | The page fades in |
| 3.3s | The manta lands and the page reacts to the pointer |

- It plays on the first load of a visit and on every reload. The back button skips it.
- Any click, tap, key or scroll skips it.
- The words show only on windows at least 700px wide.
- It never plays for reduced motion, crawlers or automated browsers.
- If the app fails to load, the page shows itself after 5 seconds.

### Card border

When a card opens, characters run from the top left corner to the bottom right and settle into the plain
border. It takes 0.7s (`AsciiBorder.tsx`).

### Favicon

The same manta on a 32 × 32 grid, with a checkered dither through the whole body and a thicker tail so it
survives at 16px. The SVG switches to `#7cc4c6` in dark mode. The PNG is a teal fallback. Both files
were made once from the manta's shape and are not part of the build, so change them together.

## Accessibility

- With reduced motion there is no intro, border animation, fading or flapping.
- Cards open on keyboard focus, and focused links and buttons get a `manta` outline.
- The floating card is hidden from screen readers, which read the row itself. Keep the row clear on its own.
- Without JavaScript, the full project list shows and every link works.

## Voice

Short and plain. Say what a thing does, not how impressive it is: "Reads a codebase and writes
the documentation for it."

## Changing content

| To change | Edit |
| --- | --- |
| Bio | `src/components/Bio.tsx` |
| Work | `src/data/workExperience.ts` |
| Projects | `src/data/projects.ts` |
| Footer links | `src/data/socialLinks.ts` |
| Card pictures | `public/previews/` |

`public/llms.txt` is the plain text profile for AI agents. It is written by hand and lists more than the
page does on purpose, so removing something from the page does not mean removing it there.
