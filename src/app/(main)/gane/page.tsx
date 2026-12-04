"use client";

import { RevealProvider, Block } from "@/lib/reveal";

export default function GanePage() {
  return (
    <RevealProvider>
      <div className="px-5 flex-1 flex flex-col items-center justify-center gap-2 text-center">
        <Block duration={400}>
          <h1 className="text-2xl">Gane</h1>
        </Block>
        <Block duration={400}>
          <p className="text-sm text-black/50">Propuesta</p>
        </Block>
      </div>
    </RevealProvider>
  );
}
