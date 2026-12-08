import type { Metadata } from "next";
import ContentGrid from "@/components/ContentGrid";
import BrandTabs from "@/components/BrandTabs";
import ThumbGenerator from "./ThumbGenerator";
import DailyGenerator from "./DailyGenerator";

export const metadata: Metadata = {
  title: "El Pulso / Tools",
  description: "Genera los thumbnails y el resumen diario de El Pulso listos para publicar.",
  robots: { index: false },
};

export default function PulsoToolsPage() {
  return (
    <ContentGrid className="flex flex-col gap-20 pb-24">
      <div className="flex flex-col gap-4 pt-6">
        <BrandTabs />
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-[48px] font-bold leading-none text-[#1d1d1d]">Pulso</h1>
          <p className="text-[21px] text-[#6e6e73]">
            / <span className="text-[#1d1d1d]">Tools</span>
          </p>
        </div>
      </div>

      <section className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h2 className="text-[40px] leading-[1.1] md:text-[56px]">Generador de thumbnails</h2>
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
    </ContentGrid>
  );
}
