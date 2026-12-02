"use client";

import { useEffect, useMemo, useState } from "react";
import { parseDaily } from "@/lib/pulsoDaily";

export default function DailyGenerator() {
  const [text, setText] = useState("");
  const [history, setHistory] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parsed = useMemo(() => (text.trim() ? parseDaily(text, history) : null), [text, history]);

  useEffect(() => {
    if (!text.trim()) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/pulso/daily", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text, history }),
          signal: controller.signal,
        });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? "No se pudo generar la imagen.");
        }
        const url = URL.createObjectURL(await res.blob());
        setPreview((old) => {
          if (old) URL.revokeObjectURL(old);
          return url;
        });
      } catch (e) {
        if (!controller.signal.aborted) setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 500);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text, history]);

  // Hide the last render when the textarea is emptied.
  const shown = text.trim() ? preview : null;
  const d = parsed?.data;
  const fileName = `pulso-${d?.link.split("/").filter(Boolean).pop()?.replace(/[^a-z0-9-]/gi, "") || "diario"}.png`;
  const assetCount = d?.groups.reduce((n, g) => n + g.assets.length, 0) ?? 0;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      {/* Controls */}
      <div className="flex flex-col gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-[14px] font-bold uppercase tracking-wide">Texto del día</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            placeholder={"Pega aquí el texto completo de “Hoy en El Pulso de las Divisas”, tal cual se publica."}
            className="w-full resize-y rounded-lg border border-black/20 p-3 text-[15px] leading-[1.4] outline-none focus:border-black"
          />
          <span className="text-[13px] leading-[1.4] text-black/60">
            Cada dato se coloca solo en su lugar. Lo que no va en la imagen (factores clave, opinión) se ignora.
          </span>
        </label>

        {parsed && d && (
          <div className="flex flex-col gap-2 rounded-lg border border-black/10 p-4 text-[14px] leading-[1.4]">
            <span className="text-[14px] font-bold uppercase tracking-wide">Detectado</span>
            <ul className="flex flex-col gap-1 text-black/70">
              <li>
                {d.date ? "✓" : "✗"} Fecha: {d.weekday} {d.date}
              </li>
              <li>
                {d.usdmxn.value ? "✓" : "✗"} USDMXN: {d.usdmxn.value} {d.usdmxn.change && `(${d.usdmxn.change})`}
              </li>
              <li>
                {d.supports && d.pivot && d.resistances ? "✓" : "✗"} Zonas de reacción
              </li>
              <li>
                {assetCount ? "✓" : "✗"} Activos: {assetCount}
              </li>
              <li>
                {d.keyDates.length ? "✓" : "✗"} Fechas clave: {d.keyDates.length}
              </li>
              <li>{d.link ? "✓" : "✗"} Link</li>
            </ul>
            {parsed.missing.length > 0 && (
              <p className="text-[#d43c16]">Falta: {parsed.missing.join(", ")}.</p>
            )}
            {parsed.notes.map((n) => (
              <p key={n} className="text-black/50">
                {n}
              </p>
            ))}
          </div>
        )}

        <details className="text-[14px]">
          <summary className="cursor-pointer font-bold uppercase tracking-wide">Gráfica: cierres anteriores (opcional)</summary>
          <div className="mt-2 flex flex-col gap-2">
            <textarea
              value={history}
              onChange={(e) => setHistory(e.target.value)}
              rows={3}
              placeholder="18.41 18.62 18.95 19.20 19.44"
              className="w-full resize-y rounded-lg border border-black/20 p-3 text-[14px] outline-none focus:border-black"
            />
            <span className="text-[13px] leading-[1.4] text-black/60">
              Cierres del USDMXN del más antiguo al más reciente, separados por espacios. Si lo dejas vacío, la gráfica
              va del cierre anterior al precio actual pasando por el rango overnight.
            </span>
          </div>
        </details>

        <a
          href={shown ?? undefined}
          download={fileName}
          aria-disabled={!shown || loading}
          className={`rounded-lg px-4 py-3 text-center text-[16px] font-bold text-white transition-opacity ${
            shown && !loading ? "bg-[#FF6E4A] hover:opacity-90" : "pointer-events-none bg-[#FF6E4A]/50"
          }`}
        >
          Descargar PNG
        </a>
      </div>

      {/* Preview */}
      <div className="flex flex-col gap-2">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[600px] overflow-hidden rounded-lg border border-black/15 bg-black/5">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={shown}
              alt="Vista previa del resumen diario"
              className={`size-full object-contain transition-opacity ${loading ? "opacity-60" : ""}`}
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center p-8 text-center text-[15px] text-black/40">
              Pega el texto para ver la imagen
            </span>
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
