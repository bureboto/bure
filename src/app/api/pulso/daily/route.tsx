import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DAILY_HEIGHT, DAILY_WIDTH, PulsoDaily, parseDaily, type DailyAssets } from "@/lib/pulsoDaily";

/**
 * El Pulso daily summary (WhatsApp frame, 1080×1440 PNG).
 *
 *   POST /api/pulso/daily
 *     - JSON  { "text": "<texto del día tal cual>", "history": "19.41 19.52 …" (opcional) }
 *     - or the raw text as text/plain
 *   Add ?download=1 to get it as an attachment. Missing fields are listed in the X-Pulso-Missing header.
 */

const dir = (name: string) => join(process.cwd(), "assets", name);
const file = (path: string) => readFile(path);
const svgUrl = async (path: string) => `data:image/svg+xml;base64,${(await file(path)).toString("base64")}`;

const loaded = Promise.all([
  file(join(dir("pulso-thumb"), "DMSans-opsz14-Regular.ttf")),
  file(join(dir("pulso-thumb"), "DMSans-opsz14-Bold.ttf")),
  svgUrl(join(dir("pulso-daily"), "header-bg.svg")),
  svgUrl(join(dir("pulso-daily"), "logo-mark.svg")),
  svgUrl(join(dir("pulso-daily"), "logo-word.svg")),
  svgUrl(join(dir("pulso-daily"), "dot.svg")),
]).then(([regular, bold, headerBg, logoMark, logoWord, dot]) => ({
  fonts: [
    { name: "DM Sans", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "DM Sans", data: bold, weight: 700 as const, style: "normal" as const },
  ],
  assets: { headerBg, logoMark, logoWord, dot } satisfies DailyAssets,
}));

export async function POST(request: Request) {
  let text = "";
  let history = "";
  if ((request.headers.get("content-type") ?? "").includes("application/json")) {
    const body = await request.json().catch(() => null);
    text = typeof body?.text === "string" ? body.text : "";
    history = typeof body?.history === "string" ? body.history : "";
  } else {
    text = await request.text();
  }
  if (!text.trim()) return Response.json({ error: "Pega el texto del día." }, { status: 400 });

  const { data, missing } = parseDaily(text.slice(0, 50_000), history);
  const { fonts, assets } = await loaded;
  const download = new URL(request.url).searchParams.get("download") === "1";
  const slug = data.link.split("/").filter(Boolean).pop()?.replace(/[^a-z0-9-]/gi, "") || "diario";

  return new ImageResponse(<PulsoDaily data={data} assets={assets} />, {
    width: DAILY_WIDTH,
    height: DAILY_HEIGHT,
    fonts,
    headers: {
      "X-Pulso-Missing": encodeURIComponent(missing.join(", ")),
      ...(download ? { "Content-Disposition": `attachment; filename="pulso-${slug}.png"` } : {}),
    },
  });
}
