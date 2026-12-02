/**
 * El Pulso daily summary image (Figma: El Pulso › frame "Whatsapp", 1080 × 1440).
 *
 * The client pastes the daily text exactly as it is published (emojis, sections and all) and `parseDaily`
 * finds where each value goes. `PulsoDaily` renders the frame for `ImageResponse` (Satori) using the
 * sizes, spacing and colors from the Figma auto-layout.
 */
import { runWidth } from "./pulsoThumb";

export const DAILY_WIDTH = 1080;
export const DAILY_HEIGHT = 1440;
export const MAX_KEY_DATES = 4;

const NAVY = "#0F2844";
const MAGMA = "#FF6E4A";
const WHITE = "#FFFFFF";

/* ================================================================ parsing */

export type Asset = { name: string; value: string; change: string };
export type KeyDate = { date: string; text: string };
export type MarketGroup = { title: string; assets: Asset[] };

export type DailyData = {
  weekday: string; // "Miércoles"
  date: string; // "25 nov. 2026"
  link: string;
  usdmxn: { value: string; change: string };
  overnight: string;
  supports: string;
  pivot: string;
  resistances: string;
  groups: MarketGroup[];
  keyDates: KeyDate[];
  /** Optional closing prices (oldest → newest) to draw the trend line with. */
  history: number[];
};

export type ParseResult = { data: DailyData; missing: string[]; notes: string[] };

const GROUP_TITLES = ["Divisas", "Bolsas", "Commodities", "Criptomonedas"];
const WEEKDAYS = "lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo";
const MONTHS: Record<string, string> = {
  enero: "ene",
  febrero: "feb",
  marzo: "mar",
  abril: "abr",
  mayo: "may",
  junio: "jun",
  julio: "jul",
  agosto: "ago",
  septiembre: "sep",
  setiembre: "sep",
  octubre: "oct",
  noviembre: "nov",
  diciembre: "dic",
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
const month = (m: string) => MONTHS[m.toLowerCase()] ?? m.toLowerCase().slice(0, 3);

/** Drops leading emojis, bullets and symbols: "💵 USDMXN: …" → "USDMXN: …". */
const clean = (line: string) => line.replace(/^[^\p{L}\p{N}(]+/u, "").trim();

/** Display names as they appear in the Figma frame (the published text uses longer names). */
function displayName(name: string) {
  const aliases: Record<string, string> = {
    "índice dólar (dxy)": "Índice (DXY)",
    "indice dolar (dxy)": "Índice (DXY)",
    "s&p/bmv ipc": "S&P/BMV",
  };
  const n = name.replace(/\s*\((?:USD|MXN|EUR)\/[^)]*\)/gi, "").trim(); // "WTI (USD/barril)" → "WTI"
  return aliases[n.toLowerCase()] ?? n;
}

/** "(+0.3896 | +2.00%)" → "+0.3896 | +2.00%" with typographic minus kept as typed. */
const changeText = (s: string) => s.replace(/^\(|\)$/g, "").replace(/\s*\|\s*/g, " | ").trim();

export function parseDaily(input: string, historyInput = ""): ParseResult {
  const lines = input.split(/\r?\n/).map(clean);
  const data: DailyData = {
    weekday: "",
    date: "",
    link: "",
    usdmxn: { value: "", change: "" },
    overnight: "",
    supports: "",
    pivot: "",
    resistances: "",
    groups: GROUP_TITLES.map((title) => ({ title, assets: [] })),
    keyDates: [],
    history: [],
  };
  const notes: string[] = [];

  let section: "group" | "dates" | null = null;
  let group: MarketGroup | null = null;

  const headerDate = new RegExp(`^(${WEEKDAYS})\\s+(\\d{1,2})\\s+de\\s+([a-záéíóú]+)\\s+de\\s+(\\d{4})`, "i");
  const keyDate = new RegExp(`^(${WEEKDAYS})\\s+(\\d{1,2})\\s+de\\s+([a-záéíóú]+)(?:\\s+de\\s+\\d{4})?\\s*[–—-]\\s*(.+)$`, "i");
  const asset = /^(.+?)\s+([\d.,]+)\s*(\([^()]*\|[^()]*\))\s*$/;

  for (const line of lines) {
    if (!line) continue;

    const url = line.match(/https?:\/\/\S+/);
    if (url && !data.link) data.link = url[0];

    let m: RegExpMatchArray | null;
    if (!data.date && (m = line.match(headerDate))) {
      data.weekday = capitalize(m[1]);
      data.date = `${Number(m[2])} ${month(m[3])}. ${m[4]}`;
      continue;
    }
    if ((m = line.match(/^USDMXN\s*:?\s*([\d.,]+)\s*(\([^()]*\))/i))) {
      data.usdmxn = { value: m[1], change: changeText(m[2]) };
      section = null;
      continue;
    }
    if ((m = line.match(/^Rango overnight\s*:?\s*(.+)$/i))) {
      data.overnight = m[1].replace(/\s*[-–—]\s*/, " – ");
      continue;
    }
    if ((m = line.match(/^Soportes\s*:?\s*(.+)$/i))) {
      data.supports = m[1].replace(/\s*\|\s*/g, " | ");
      continue;
    }
    if ((m = line.match(/^Pivote(?:\s+USDMXN)?\s*:?\s*(.+)$/i))) {
      data.pivot = m[1];
      continue;
    }
    if ((m = line.match(/^Resistencias\s*:?\s*(.+)$/i))) {
      data.resistances = m[1].replace(/\s*\|\s*/g, " | ");
      continue;
    }

    const title = GROUP_TITLES.find((t) => t.toLowerCase() === line.toLowerCase());
    if (title) {
      section = "group";
      group = data.groups.find((g) => g.title === title)!;
      continue;
    }
    if (/^Fechas clave$/i.test(line)) {
      section = "dates";
      continue;
    }

    if (section === "group" && group && (m = line.match(asset))) {
      if (group.assets.length < 3) group.assets.push({ name: displayName(m[1]), value: m[2], change: changeText(m[3]) });
      else notes.push(`${group.title}: solo caben 3, se omitió "${m[1]}".`);
      continue;
    }
    if (section === "dates" && (m = line.match(keyDate))) {
      if (data.keyDates.length < MAX_KEY_DATES) {
        data.keyDates.push({ date: `${Number(m[2])} ${month(m[3])} (${capitalize(m[1])})`, text: m[4].trim() });
      } else notes.push(`Fechas clave: solo caben ${MAX_KEY_DATES}, se omitió "${m[4].trim()}".`);
      continue;
    }
    // Any other line ends the current list (e.g. "Factores clave", paragraphs of analysis).
    if (section) {
      section = null;
      group = null;
    }
  }

  data.history = historyInput
    .split(/[\s;]+/)
    .map((s) => Number(s.replace(/,/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0);

  const missing: string[] = [];
  if (!data.date) missing.push("Fecha (ej. “Miércoles 25 de noviembre de 2026”)");
  if (!data.usdmxn.value) missing.push("USDMXN");
  if (!data.overnight) missing.push("Rango overnight");
  if (!data.supports) missing.push("Soportes");
  if (!data.pivot) missing.push("Pivote");
  if (!data.resistances) missing.push("Resistencias");
  for (const g of data.groups) if (!g.assets.length) missing.push(g.title);
  if (!data.keyDates.length) missing.push("Fechas clave");
  if (!data.link) missing.push("Link del análisis");

  return { data, missing, notes };
}

/* ================================================================ trend line */

const num = (s: string) => Number(s.replace(/,/g, ""));

/**
 * Points for the trend line. With pasted closes it plots them; otherwise it uses today's data:
 * previous close (price − change) → overnight range → current price.
 */
export function trendSeries(data: DailyData): number[] {
  const price = num(data.usdmxn.value);
  if (data.history.length >= 2) return [...data.history, ...(Number.isFinite(price) ? [price] : [])];

  const delta = num(data.usdmxn.change.split("|")[0].replace(/[−–]/g, "-").replace(/\s/g, ""));
  const prev = price - (Number.isFinite(delta) ? delta : 0);
  const [low, high] = data.overnight.split("–").map((s) => num(s.trim()));
  if (!Number.isFinite(price)) return [0, 1, 0.7, 2];
  if (!Number.isFinite(low) || !Number.isFinite(high)) return [prev, price];
  // Up day: dips to the overnight low, rallies to the high, settles at the price. Down day: the mirror.
  return price >= prev ? [prev, low, high, price] : [prev, high, low, price];
}

/** Same style as the Figma "Graphic": 4px magma line, magma→white gradient below, 351.3 × 114.6 box. */
export function trendSvg(series: number[]) {
  const W = 351.308;
  const H = 114.598;
  const pad = 2; // half the stroke, as in the exported SVG (355.309 × 118.599 canvas)
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const pts = series.map((v, i) => {
    const x = pad + (series.length === 1 ? W : (i / (series.length - 1)) * W);
    const y = pad + (max === min ? H / 2 : ((max - v) / span) * H);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("");
  const bottom = (pad + H).toFixed(2);
  const area = `${line}L${pts[pts.length - 1][0].toFixed(2)} ${bottom}L${pts[0][0].toFixed(2)} ${bottom}Z`;
  const svg = `<svg width="355.309" height="118.599" viewBox="0 0 355.309 118.599" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="${area}" fill="url(#g)"/><path d="${line}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke="${MAGMA}"/><defs><linearGradient id="g" x1="177.654" y1="-9.43895" x2="177.654" y2="${bottom}" gradientUnits="userSpaceOnUse"><stop stop-color="${MAGMA}"/><stop offset="1" stop-color="white"/></linearGradient></defs></svg>`;
  return `data:image/svg+xml;base64,${typeof Buffer !== "undefined" ? Buffer.from(svg).toString("base64") : btoa(svg)}`;
}

/* ================================================================ template */

export type DailyAssets = { headerBg: string; logoMark: string; logoWord: string; dot: string };

/** Letter spacing in the frame is −2% of the font size on every text style. */
const ls = (size: number) => -0.02 * size;

/** Font size for an asset cell so "Name Value" fits the column (32px in Figma, shrinks if needed). */
function cellSize(a: Asset, width: number) {
  for (let size = 32; size > 22; size -= 1) {
    const w = (runWidth(`${a.name} `, false, size) + runWidth(a.value, true, size)) * 0.98;
    if (w <= width) return size;
  }
  return 22;
}

const COLUMN = 920 / 3; // 306.67 — three equal columns inside the 920px content

export function PulsoDaily({ data, assets }: { data: DailyData; assets: DailyAssets }) {
  const dateCols = Math.max(3, data.keyDates.length);
  const dateWidth = 920 / dateCols;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: DAILY_WIDTH,
        height: DAILY_HEIGHT,
        backgroundColor: WHITE,
        fontFamily: "DM Sans",
        color: NAVY,
      }}
    >
      {/* ───── Header (259px, navy shape with rounded notch) */}
      <div style={{ position: "absolute", left: 0, top: 0.17, width: 1080, height: 259, display: "flex", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={assets.headerBg}
          width={1098.705}
          height={268.265}
          style={{ position: "absolute", left: -10, top: -8.78, width: 1098.705, height: 268.265 }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 42,
            width: 1080,
            padding: "0 100px",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div style={{ position: "relative", display: "flex", width: 269, height: 53 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={assets.logoMark} width={81.587} height={51.113} style={{ position: "absolute", left: 0, top: 0.96, width: 81.587, height: 51.113 }} />
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={assets.logoWord} width={169.5} height={53} style={{ position: "absolute", left: 99.5, top: 0, width: 169.5, height: 53 }} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              fontSize: 36,
              lineHeight: 1.2,
              letterSpacing: ls(36),
              color: WHITE,
            }}
          >
            <span style={{ fontWeight: 700, color: MAGMA }}>{data.weekday}</span>
            <span>{data.date}</span>
          </div>
        </div>
      </div>

      {/* ───── Body ("Frame 126": x 0, y 180.17) */}
      <div style={{ position: "absolute", left: 0, top: 180.17, width: 1080, display: "flex", flexDirection: "column" }}>
        {/* 1 · USDMXN */}
        <div style={{ display: "flex", padding: "24px 80px", width: 1080 }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", width: 920 }}>
            {/* Vertical "USDMXN" (60px, rotated −90°) */}
            <div style={{ position: "relative", display: "flex", width: 72, height: 238 }}>
              <div
                style={{
                  position: "absolute",
                  left: -83,
                  top: 83,
                  width: 238,
                  height: 72,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 60,
                  lineHeight: 1.2,
                  letterSpacing: ls(60),
                  transform: "rotate(-90deg)",
                }}
              >
                USDMXN
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 857 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 38, width: 857 }}>
                <div style={{ display: "flex", flexDirection: "column", width: 411 }}>
                  <div style={{ display: "flex", fontSize: 120, lineHeight: 1.2, letterSpacing: ls(120), marginBottom: -20 }}>
                    {data.usdmxn.value}
                  </div>
                  <div style={{ display: "flex", fontSize: 36, lineHeight: 1.2, letterSpacing: ls(36) }}>
                    {data.usdmxn.change ? `(${data.usdmxn.change})` : ""}
                  </div>
                </div>
                {/* Trend line ("Graphic", 351.3 × 114.6) */}
                <div style={{ position: "relative", display: "flex", width: 351.308, height: 114.598 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img
                    src={trendSvg(trendSeries(data))}
                    width={355.309}
                    height={118.599}
                    style={{ position: "absolute", left: -2, top: -2, width: 355.309, height: 118.599 }}
                  />
                </div>
              </div>

              {/* Details: Rango overnight · Soportes · Pivote · Resistencias */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  width: 857,
                  fontSize: 28,
                  lineHeight: 1.2,
                  letterSpacing: ls(28),
                }}
              >
                {[
                  ["Rango overnight", data.overnight],
                  ["Soportes", data.supports],
                  ["Pivote", data.pivot],
                  ["Resistencias", data.resistances],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontWeight: 700 }}>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2 · Markets */}
        <div style={{ display: "flex", padding: "0 80px", width: 1080 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              padding: "24px 0",
              width: 920,
              borderTop: `1px solid ${NAVY}`,
            }}
          >
            {data.groups.map((g) => (
              <div key={g.title} style={{ display: "flex", flexDirection: "column", width: 920 }}>
                <div style={{ display: "flex", fontSize: 28, lineHeight: 1.2, letterSpacing: ls(28), fontWeight: 700, color: MAGMA }}>
                  {g.title}
                </div>
                <div style={{ display: "flex", width: 920 }}>
                  {[0, 1, 2].map((i) => {
                    const a = g.assets[i];
                    if (!a) return <div key={i} style={{ display: "flex", width: COLUMN }} />;
                    const size = cellSize(a, COLUMN - 8);
                    return (
                      <div key={i} style={{ display: "flex", flexDirection: "column", width: COLUMN }}>
                        <div style={{ display: "flex", fontSize: size, lineHeight: 1.3, letterSpacing: ls(size), height: 32 * 1.3, alignItems: "flex-end" }}>
                          <span style={{ whiteSpace: "pre" }}>{`${a.name} `}</span>
                          <span style={{ fontWeight: 700 }}>{a.value}</span>
                        </div>
                        <div style={{ display: "flex", fontSize: 28, lineHeight: 1.3, letterSpacing: ls(28) }}>({a.change})</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 · Fechas clave (timeline, up to 4) */}
        <div style={{ display: "flex", padding: "0 80px", width: 1080 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              padding: "24px 0",
              width: 920,
              borderTop: `1px solid ${NAVY}`,
            }}
          >
            <div style={{ display: "flex", fontSize: 32, lineHeight: 1.2, letterSpacing: ls(32), fontWeight: 700 }}>Fechas clave</div>
            <div style={{ display: "flex", alignItems: "flex-start", width: 920 }}>
              {data.keyDates.map((d, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 16, width: dateWidth }}>
                  <div style={{ display: "flex", alignItems: "center", width: dateWidth, height: 16 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                    <img src={assets.dot} width={16} height={16} style={{ width: 16, height: 16 }} />
                    {i < data.keyDates.length - 1 && <div style={{ display: "flex", flexGrow: 1, height: 1, backgroundColor: "#000000" }} />}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      paddingRight: 32,
                      fontSize: 24,
                      lineHeight: 1.1, // Figma: 24px / 1.1 (reduced from 1.2)
                      letterSpacing: ls(24),
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>{d.date}</span>
                    <span>{d.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ───── Footer link */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1350.17,
          width: 1080,
          padding: "10px 80px",
          display: "flex",
          fontSize: 24,
          lineHeight: 1.2,
          letterSpacing: ls(24),
        }}
      >
        <span style={{ fontWeight: 700, color: MAGMA, whiteSpace: "pre" }}>Escucha</span>
        <span style={{ whiteSpace: "pre" }}>{` el análisis completo: ${data.link}`}</span>
      </div>
    </div>
  );
}
