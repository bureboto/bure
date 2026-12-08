import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Gane / Propuesta",
  description: "Propuesta de branding para Gane, por Bure.",
  robots: { index: false, follow: false },
};

export default function GaneLayout({ children }: { children: ReactNode }) {
  return children;
}
