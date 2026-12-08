"use client";

import { artworks } from "@/lib/artworks";
import { LangText } from "@/lib/langTransition";
import { RevealProvider, Block } from "@/lib/reveal";

// Orden de la grilla: del más barato al más caro. Las piezas sin precio
// van al final; los empates conservan el orden de la hoja de cálculo.
function priceValue(price?: string) {
  const n = price ? Number(price.replace(/[^0-9.]/g, "")) : NaN;
  return Number.isFinite(n) && n > 0 ? n : Infinity;
}
const sortedArtworks = [...artworks].sort((a, b) => priceValue(a.price) - priceValue(b.price));

function ArtworkCard({ artwork, delay }: { artwork: (typeof artworks)[number]; delay: number }) {
  return (
    <Block delay={delay} duration={400} className="flex flex-col gap-2">
      {/* La foto toma el 100% del alto del contenedor, ancho proporcional,
          centrada horizontalmente. Sin foto queda el recuadro blanco. */}
      <div className="flex h-[280px] w-full justify-center overflow-hidden bg-[#ffffff] lg:h-[350px]">
        {artwork.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={encodeURI(artwork.image)}
            alt={`${artwork.title}, ${artwork.year}`}
            loading="lazy"
            className="h-full w-auto max-w-none shrink-0"
          />
        )}
      </div>
      <div className="flex flex-col gap-2 text-[12px] text-[#1d1d1d]">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
          <p className="font-bold lg:flex-1">
            {artwork.title}, {artwork.year}
          </p>
          <div className="lg:flex-1">
            <p>{artwork.medium}</p>
            {artwork.dimensions && <p>{artwork.dimensions}</p>}
            {/* Precio debajo de las especificaciones, separado 16px y en itálica */}
            {artwork.price && <p className="mt-4 italic">{artwork.price}</p>}
          </div>
        </div>
        {artwork.moreHref && (
          <a href={artwork.moreHref} className="underline underline-offset-2">
            <LangText>+ Info</LangText>
          </a>
        )}
      </div>
    </Block>
  );
}

export default function PiecesPage() {
  return (
    <RevealProvider>
      <div className="flex flex-1 flex-col gap-6 px-[28px] pb-12 lg:flex-row lg:items-start lg:gap-6">
        {/* Desktop: rotated jumbo label beside the grid, same pattern as Archive's year label */}
        <Block duration={350} className="hidden h-[239px] w-[92px] shrink-0 items-center justify-center lg:flex">
          <p className="-rotate-90 whitespace-nowrap text-[80px] font-light leading-none text-[#1d1d1d]">Pieces</p>
        </Block>
        {/* Mobile: plain horizontal title */}
        <Block duration={350} className="lg:hidden">
          <p className="text-[80px] font-light leading-none text-[#1d1d1d]">Pieces</p>
        </Block>

        <div className="grid flex-1 grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-4">
          {sortedArtworks.map((artwork, i) => (
            <ArtworkCard key={artwork.id} artwork={artwork} delay={120 + i * 60} />
          ))}
        </div>
      </div>
    </RevealProvider>
  );
}
