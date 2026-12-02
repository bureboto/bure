import type { Metadata } from "next";
import ThumbGenerator from "./ThumbGenerator";
import DailyGenerator from "./DailyGenerator";

export const metadata: Metadata = {
  title: "El Pulso / Generador de imágenes",
  description: "Genera los thumbnails y el resumen diario de El Pulso listos para publicar.",
  robots: { index: false },
};

export default function PulsoThumbPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-20 px-4 py-10 md:px-10 md:py-16">
      <section className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-[40px] leading-[1.1] md:text-[56px]">Generador de thumbnails</h1>
          <p className="max-w-[640px] text-[18px] leading-[1.4] text-black/60">
            Escribe el título, elige el estilo y descarga el PNG (1600 × 900). Tipografía, colores y posiciones salen
            del template de Figma.
          </p>
        </header>
        <ThumbGenerator />
      </section>

      <section className="flex flex-col gap-8 border-t border-black/10 pt-16">
        <header className="flex flex-col gap-2">
          <h2 className="text-[40px] leading-[1.1] md:text-[56px]">Resumen diario</h2>
          <p className="max-w-[640px] text-[18px] leading-[1.4] text-black/60">
            Pega el texto del día y descarga la imagen para WhatsApp (1080 × 1440).
          </p>
        </header>
        <DailyGenerator />
      </section>
    </div>
  );
}
