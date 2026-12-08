"use client";

import { useEffect, useState } from "react";

export type MenuSection = { id: string; label: string };

/**
 * "Lateral Menú" from the Figma brand kit frame (node 3779:39151): a desktop-only
 * anchor list that stays fixed beside the content while it scrolls, with the
 * section currently in view highlighted (scroll-spy, as in ArchiveTabs).
 */
export default function LateralMenu({ sections }: { sections: MenuSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Secciones del brand kit" className="sticky top-[88px] flex flex-col items-start gap-[10px] pr-10 text-[18px] leading-none">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", `#${id}`);
            setActive(id);
          }}
          className={`whitespace-nowrap transition-colors ${
            active === id ? "font-bold text-[#1d1d1d]" : "text-[#909096] hover:text-[#1d1d1d]"
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
