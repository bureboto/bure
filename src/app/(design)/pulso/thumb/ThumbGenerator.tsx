"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TITLE_MAX_CHARS, layoutTitle, type Variant } from "@/lib/pulsoThumb";

const DEFAULT_TITLE = "Entre Fed y Banxico, el *USDMXN roza su máximo de 52 semanas.*";

const VARIANT_OPTIONS: { id: Variant; label: string; swatch: string }[] = [
  { id: "dark", label: "Dark", swatch: "#0F2844" },
  { id: "light", label: "Light", swatch: "#FFFFFF" },
  { id: "magma", label: "Magma", swatch: "#FF6E4A" },
];

export default function ThumbGenerator() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [variant, setVariant] = useState<Variant>("dark");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<{ url: string; blob: Blob } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const fit = useMemo(() => layoutTitle(title, variant), [title, variant]);

  // Re-render the thumbnail (debounced) whenever an input changes.
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const form = new FormData();
        form.set("title", title);
        form.set("variant", variant);
        if (photo) form.set("photo", photo);
        const res = await fetch("/api/pulso/thumb", { method: "POST", body: form, signal: controller.signal });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? "No se pudo generar la imagen.");
        }
        const blob = await res.blob();
        setPreview((old) => {
          if (old) URL.revokeObjectURL(old.url);
          return { url: URL.createObjectURL(blob), blob };
        });
      } catch (e) {
        if (!controller.signal.aborted) setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 400);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [title, variant, photo]);

  const fileName = useMemo(() => {
    const slug = title
      .replace(/\*/g, "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60);
    return `pulso-${variant}-${slug || "thumb"}.png`;
  }, [title, variant]);

  const directLink = useMemo(() => {
    const params = new URLSearchParams({ title, variant });
    return `/api/pulso/thumb?${params}`;
  }, [title, variant]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      {/* Controls */}
      <div className="flex flex-col gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-[14px] font-bold uppercase tracking-wide">Título</span>
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={TITLE_MAX_CHARS}
            rows={5}
            className="w-full resize-y rounded-lg border border-black/20 p-3 text-[18px] leading-[1.4] outline-none focus:border-black"
          />
          <span className="text-[13px] leading-[1.4] text-black/60">
            Pon entre <code className="rounded bg-black/5 px-1">*asteriscos*</code> la parte que va resaltada. Enter
            fuerza un salto de línea; si no, el texto se acomoda solo.
          </span>
          <span className={`text-[13px] ${fit.fits ? "text-black/40" : "text-[#d43c16]"}`}>
            {title.length}/{TITLE_MAX_CHARS} · {fit.fits ? `${fit.size}px, ${fit.lines.length} líneas` : "El título es demasiado largo, recórtalo."}
          </span>
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[14px] font-bold uppercase tracking-wide">Estilo</legend>
          <div className="flex gap-2">
            {VARIANT_OPTIONS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariant(v.id)}
                aria-pressed={variant === v.id}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[15px] transition-colors ${
                  variant === v.id ? "border-black bg-black text-white" : "border-black/20 hover:border-black"
                }`}
              >
                <span className="size-4 rounded-full border border-black/20" style={{ backgroundColor: v.swatch }} />
                {v.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <span className="text-[14px] font-bold uppercase tracking-wide">Foto (opcional)</span>
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
            className="text-[14px] file:mr-3 file:rounded-lg file:border file:border-black/20 file:bg-white file:px-3 file:py-2 file:text-[14px] hover:file:border-black"
          />
          {photo && (
            <button
              type="button"
              onClick={() => {
                setPhoto(null);
                if (fileInput.current) fileInput.current.value = "";
              }}
              className="self-start text-[13px] text-black/60 underline"
            >
              Usar la foto por defecto
            </button>
          )}
        </div>

        <a
          href={preview?.url}
          download={fileName}
          aria-disabled={!preview || loading}
          className={`rounded-lg px-4 py-3 text-center text-[16px] font-bold text-white transition-opacity ${
            preview && !loading ? "bg-[#FF6E4A] hover:opacity-90" : "pointer-events-none bg-[#FF6E4A]/50"
          }`}
        >
          Descargar PNG
        </a>

        {!photo && (
          <p className="text-[13px] leading-[1.4] text-black/50">
            Link directo (para automatizaciones):{" "}
            <a href={directLink} target="_blank" rel="noreferrer" className="break-all underline">
              {directLink.length > 80 ? `${directLink.slice(0, 80)}…` : directLink}
            </a>
          </p>
        )}
      </div>

      {/* Preview */}
      <div className="flex flex-col gap-2">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-black/15 bg-black/5">
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview.url}
              alt="Vista previa del thumbnail"
              className={`size-full object-contain transition-opacity ${loading ? "opacity-60" : ""}`}
            />
          )}
          {loading && (
            <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[12px] text-white">
              Generando…
            </span>
          )}
        </div>
        {error && <p className="text-[14px] text-[#d43c16]">{error}</p>}
      </div>
    </div>
  );
}
