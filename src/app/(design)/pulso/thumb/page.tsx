import type { Metadata } from "next";
import ThumbGenerator from "./ThumbGenerator";

export const metadata: Metadata = {
  title: "El Pulso / Generador de thumbnails",
  description: "Escribe el título y descarga el thumbnail de El Pulso listo para publicar.",
  robots: { index: false },
};

export default function PulsoThumbPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-10 md:px-10 md:py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-[40px] leading-[1.1] md:text-[56px]">Generador de thumbnails</h1>
        <p className="max-w-[640px] text-[18px] leading-[1.4] text-black/60">
          Escribe el título, elige el estilo y descarga el PNG (1600 × 900). Tipografía, colores y posiciones salen del
          template de Figma.
        </p>
      </header>
      <ThumbGenerator />
    </div>
  );
}
