/**
 * El Pulso thumbnail template (Figma: El Pulso › "Thumb" section, frames Thumb_Dark / Thumb_Light / Thumb_Magma).
 *
 * Renders a 1600×900 JSX tree for `ImageResponse` (Satori). Every position and size below is copied from
 * the Figma frames so the output matches the design; the only dynamic parts are the title, the variant
 * and the photo (any photo is cover-fitted into the right side).
 *
 * Title syntax: wrap the accent part in asterisks — "Entre Fed y Banxico, el *USDMXN roza su máximo*".
 * New lines in the input force a line break; otherwise the title wraps automatically and the font size
 * steps down from 80px (Thumb/Display) until it fits.
 */
import metrics from "./pulsoThumbMetrics.json";

export const THUMB_WIDTH = 1600;
export const THUMB_HEIGHT = 900;
export const TITLE_MAX_CHARS = 160;

const NAVY = "#0F2844";
const MAGMA = "#FF6E4A";
const WHITE = "#FFFFFF";

export const VARIANTS = ["dark", "light", "magma"] as const;
export type Variant = (typeof VARIANTS)[number];

export function parseVariant(value: string | null | undefined): Variant {
  return VARIANTS.includes(value as Variant) ? (value as Variant) : "dark";
}

type VariantStyle = {
  bg: "bg-dark" | "bg-light" | "bg-magma";
  logo: "orange" | "navy";
  text: string;
  accent: string;
  accentBold: boolean;
};

const VARIANT_STYLES: Record<Variant, VariantStyle> = {
  dark: { bg: "bg-dark", logo: "orange", text: WHITE, accent: MAGMA, accentBold: false },
  light: { bg: "bg-light", logo: "orange", text: NAVY, accent: MAGMA, accentBold: false },
  magma: { bg: "bg-magma", logo: "navy", text: NAVY, accent: NAVY, accentBold: true },
};

/** Static assets the template needs, as data URLs (loaded by the route handler). */
export type ThumbAssets = {
  photo: string;
  bg: Record<VariantStyle["bg"], string>;
  logoMark: Record<VariantStyle["logo"], string>;
  logoWord: Record<VariantStyle["logo"], string>;
};

/* ---------------------------------------------------------------- layout constants (from Figma) */

// "Content" auto-layout column: x 76, y 71.34, 640.017 × 754.944, space-between.
const CONTENT = { left: 76, top: 71.34, width: 640, height: 754.944 };
const LOGO_HEIGHT = 50.944;
const HANDLE_SIZE = 40; // Thumb/Detail
const LINE_HEIGHT = 1.1;
/** Minimum breathing room kept between title and logo / handle when the title grows. */
const MIN_GAP = 48;
const TITLE_MAX_HEIGHT = CONTENT.height - LOGO_HEIGHT - HANDLE_SIZE * LINE_HEIGHT - MIN_GAP * 2;
const TITLE_SIZES = [80, 76, 72, 68, 64, 60, 56, 52, 48];

/* ---------------------------------------------------------------- title parsing + fitting */

type Run = { text: string; accent: boolean };
type Word = Run[];
export type TitleLine = Run[];

const widths = metrics as { regular: Record<string, number>; bold: Record<string, number> };

export function runWidth(text: string, bold: boolean, size: number) {
  const table = bold ? widths.bold : widths.regular;
  let em = 0;
  for (const ch of text) em += table[ch] ?? 0.6;
  return em * size;
}

/** Splits "a *b c* d\ne" into paragraphs of words, each word a list of runs (accent may change mid-word). */
function parseTitle(input: string): Word[][] {
  let accent = false;
  return input
    .slice(0, TITLE_MAX_CHARS)
    .split(/\r?\n/)
    .map((line) => {
      const words: Word[] = [];
      let word: Word = [];
      const push = (ch: string) => {
        const last = word[word.length - 1];
        if (last && last.accent === accent) last.text += ch;
        else word.push({ text: ch, accent });
      };
      for (const ch of line) {
        if (ch === "*") accent = !accent;
        else if (/\s/.test(ch)) {
          if (word.length) words.push(word);
          word = [];
        } else push(ch);
      }
      if (word.length) words.push(word);
      return words;
    })
    .filter((words, i, all) => words.length > 0 || (i > 0 && i < all.length - 1));
}

function wrap(paragraphs: Word[][], size: number, style: VariantStyle) {
  const bold = (r: Run) => r.accent && style.accentBold;
  const wordWidth = (w: Word) => w.reduce((sum, r) => sum + runWidth(r.text, bold(r), size), 0);
  const space = runWidth(" ", false, size);
  const lines: TitleLine[] = [];
  let overflow = false;

  for (const words of paragraphs) {
    let line: TitleLine = [];
    let width = 0;
    for (const word of words) {
      const w = wordWidth(word);
      if (w > CONTENT.width) overflow = true;
      if (line.length && width + space + w > CONTENT.width) {
        lines.push(line);
        line = [];
        width = 0;
      }
      if (line.length) {
        // The space takes the accent of the previous run so highlighted phrases stay one span.
        line.push({ text: " ", accent: line[line.length - 1].accent && word[0].accent });
        width += space;
      }
      line.push(...word.map((r) => ({ ...r })));
      width += w;
    }
    lines.push(line);
  }

  // Merge adjacent runs with the same accent.
  const merged = lines.map((line) =>
    line.reduce<TitleLine>((acc, r) => {
      const last = acc[acc.length - 1];
      if (last && last.accent === r.accent) last.text += r.text;
      else acc.push({ ...r });
      return acc;
    }, []),
  );
  return { lines: merged, overflow };
}

export function layoutTitle(input: string, variant: Variant) {
  const style = VARIANT_STYLES[variant];
  const paragraphs = parseTitle(input.trim() || " ");
  for (const size of TITLE_SIZES) {
    const { lines, overflow } = wrap(paragraphs, size, style);
    if (!overflow && lines.length * size * LINE_HEIGHT <= TITLE_MAX_HEIGHT) {
      return { size, lines, fits: true };
    }
  }
  const size = TITLE_SIZES[TITLE_SIZES.length - 1];
  return { size, ...wrap(paragraphs, size, style), fits: false };
}

/* ---------------------------------------------------------------- template */

export function PulsoThumb({
  title,
  variant,
  handle = "@elPulsoDivisas",
  assets,
}: {
  title: string;
  variant: Variant;
  handle?: string;
  assets: ThumbAssets;
}) {
  const style = VARIANT_STYLES[variant];
  const { size, lines } = layoutTitle(title, variant);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: THUMB_WIDTH,
        height: THUMB_HEIGHT,
        overflow: "hidden",
        fontFamily: "DM Sans",
        backgroundColor: NAVY,
      }}
    >
      {/* Photo: cover-fitted into the area visible right of the panel (x ≥ 780). */}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        src={assets.photo}
        width={820}
        height={THUMB_HEIGHT}
        style={{ position: "absolute", left: 780, top: 0, width: 820, height: THUMB_HEIGHT, objectFit: "cover" }}
      />

      {/* "Bg" panel with the rounded notch: x −24, y −9.12, 989.899 × 909.117 */}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        src={assets.bg[style.bg]}
        width={989.899}
        height={909.117}
        style={{ position: "absolute", left: -24, top: -9.12, width: 989.899, height: 909.117 }}
      />

      <div
        style={{
          position: "absolute",
          left: CONTENT.left,
          top: CONTENT.top,
          width: CONTENT.width,
          height: CONTENT.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {/* Logo: 256.933 × 50.944 — isotype at 0–30.33%, wordmark from 36.99% */}
        <div style={{ position: "relative", display: "flex", width: 256.933, height: LOGO_HEIGHT }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={assets.logoMark[style.logo]}
            width={77.927}
            height={49.131}
            style={{ position: "absolute", left: 0, top: 0.927, width: 77.927, height: 49.131 }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={assets.logoWord[style.logo]}
            width={161.896}
            height={50.944}
            style={{ position: "absolute", left: 95.037, top: 0, width: 161.896, height: 50.944 }}
          />
        </div>

        {/* Title — Thumb/Display (DM Sans Regular 80 / 1.1), shrinks to fit */}
        <div style={{ display: "flex", flexDirection: "column", width: CONTENT.width }}>
          {lines.map((line, i) => (
            <div key={i} style={{ display: "flex", fontSize: size, lineHeight: LINE_HEIGHT, height: size * LINE_HEIGHT }}>
              {line.map((run, j) => (
                <span
                  key={j}
                  style={{
                    whiteSpace: "pre",
                    color: run.accent ? style.accent : style.text,
                    fontWeight: run.accent && style.accentBold ? 700 : 400,
                  }}
                >
                  {run.text}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Handle — Thumb/Detail (DM Sans Bold 40 / 1.1). Figma renders it at optical size 40 (auto),
            so it uses an opsz-40 instance; the title renders at opsz 14. */}
        <div
          style={{
            display: "flex",
            fontFamily: "DM Sans Detail",
            fontSize: HANDLE_SIZE,
            lineHeight: LINE_HEIGHT,
            fontWeight: 700,
            color: style.text,
          }}
        >
          {handle}
        </div>
      </div>
    </div>
  );
}
