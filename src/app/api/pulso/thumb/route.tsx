import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PulsoThumb, THUMB_HEIGHT, THUMB_WIDTH, parseVariant, type ThumbAssets, type Variant } from "@/lib/pulsoThumb";

/**
 * El Pulso thumbnail generator.
 *
 *   GET  /api/pulso/thumb?title=Entre%20Fed%20y%20Banxico,%20el%20*USDMXN*&variant=dark[&download=1]
 *   POST /api/pulso/thumb   (multipart form: title, variant, photo?, download?)
 *
 * Returns a 1600×900 PNG. Wrap the accent part of the title in *asterisks*.
 */

const ASSET_DIR = join(process.cwd(), "assets/pulso-thumb");
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

const file = (name: string) => readFile(join(ASSET_DIR, name));
const svgUrl = async (name: string) => `data:image/svg+xml;base64,${(await file(name)).toString("base64")}`;

// Fonts and assets don't depend on the request: load them once per server instance.
const loaded = Promise.all([
  file("DMSans-opsz14-Regular.ttf"),
  file("DMSans-opsz14-Bold.ttf"),
  file("DMSans-opsz40-Bold.ttf"),
  file("photo.jpg"),
  svgUrl("bg-dark.svg"),
  svgUrl("bg-light.svg"),
  svgUrl("bg-magma.svg"),
  svgUrl("logo-mark-orange.svg"),
  svgUrl("logo-mark-navy.svg"),
  svgUrl("logo-word-orange.svg"),
  svgUrl("logo-word-navy.svg"),
]).then(([regular, bold, detail, photo, bgDark, bgLight, bgMagma, markOrange, markNavy, wordOrange, wordNavy]) => ({
  // DM Sans static instances cut from the variable font (OFL, see assets/pulso-thumb/OFL.txt).
  fonts: [
    { name: "DM Sans", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "DM Sans", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "DM Sans Detail", data: detail, weight: 700 as const, style: "normal" as const },
  ],
  assets: {
    photo: `data:image/jpeg;base64,${photo.toString("base64")}`,
    bg: { "bg-dark": bgDark, "bg-light": bgLight, "bg-magma": bgMagma },
    logoMark: { orange: markOrange, navy: markNavy },
    logoWord: { orange: wordOrange, navy: wordNavy },
  } satisfies ThumbAssets,
}));

async function render({
  title,
  variant,
  photo,
  download,
}: {
  title: string;
  variant: Variant;
  photo?: string;
  download: boolean;
}) {
  const { fonts, assets } = await loaded;
  const slug =
    title
      .replace(/\*/g, "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) || "thumb";

  return new ImageResponse(
    <PulsoThumb title={title} variant={variant} assets={photo ? { ...assets, photo } : assets} />,
    {
      width: THUMB_WIDTH,
      height: THUMB_HEIGHT,
      fonts,
      headers: download ? { "Content-Disposition": `attachment; filename="pulso-${variant}-${slug}.png"` } : {},
    },
  );
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  return render({
    title: params.get("title") ?? "",
    variant: parseVariant(params.get("variant")),
    download: params.get("download") === "1",
  });
}

export async function POST(request: Request) {
  const form = await request.formData();
  const photoFile = form.get("photo");
  let photo: string | undefined;

  if (photoFile instanceof File && photoFile.size > 0) {
    if (!/^image\/(jpeg|png)$/.test(photoFile.type)) {
      return Response.json({ error: "La foto debe ser JPG o PNG." }, { status: 400 });
    }
    if (photoFile.size > MAX_PHOTO_BYTES) {
      return Response.json({ error: "La foto pesa más de 8 MB." }, { status: 400 });
    }
    photo = `data:${photoFile.type};base64,${Buffer.from(await photoFile.arrayBuffer()).toString("base64")}`;
  }

  return render({
    title: String(form.get("title") ?? ""),
    variant: parseVariant(String(form.get("variant") ?? "")),
    photo,
    download: form.get("download") === "1",
  });
}
