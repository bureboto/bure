"use client";

import type { ReactNode } from "react";
import ContentGrid from "@/components/ContentGrid";
import ProjectCard from "@/components/ProjectCard";
import {
  JumboTitle,
  Subtitle24,
  FocusText,
  BodyText,
  ContentBorderedItem,
  SectionDivider,
} from "@/components/caseStudy/Typography";
import { projects } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";
import { LangText, useDelayedLanguage } from "@/lib/langTransition";

/**
 * Propuesta para Reto: estructura de la propuesta de El Pulso
 * (/elpulsodelasdivisas) con los estilos del Brand Kit de Pulso
 * (/pulso/brandkit). Bilingüe (es/en) con la animación de cambio de idioma
 * del sitio: el texto sale y vuelve a entrar al cambiar de idioma.
 */

type Phase = {
  number: string;
  title: string;
  focus: string;
  items: string[];
  deliverables?: string;
  time: string;
};

type Copy = {
  proposal: string;
  date: string;
  lead: string;
  touchpoint: string;
  scope: string;
  deliverablesLabel: string;
  phases: Phase[];
  scheduleTitle: string;
  scheduleIntro: string;
  scheduleHead: [string, string, string];
  schedule: { week: string; phase: string; result: string }[];
  investmentTitle: string;
  investmentNote: string;
  payments: { label: string; when: string; amount: string }[];
  notesTitle: string;
  notes: string[];
  projectsTitle: string;
};

const copy: Record<"es" | "en", Copy> = {
  es: {
    proposal: "Propuesta",
    date: "17 de diciembre de 2026",
    lead: "Demos a Reto consistencia de marca, para que todos sus productos se lean como parte de lo mismo.",
    touchpoint: "Cada semana tendremos un touch point para revisar avances, resolver dudas y recibir retroalimentación.",
    scope: "Alcance",
    deliverablesLabel: "Entregables: ",
    phases: [
      {
        number: "01",
        title: "Refresh de marca",
        focus: "Actualizamos el logo de Reto y creamos un mismo sistema para todos sus productos. Es la base para todo lo demás.",
        items: [
          "Moodboard para definir la dirección del refresh.",
          "Refresh del logo de Reto: proporciones, construcción y legibilidad.",
          "Sistema de logos para Reto MD, Reto Cardiología y las especialidades que vengan.",
          "3 formatos para social media con el nuevo logo: post, carrusel y story.",
          "1 ronda de ajustes.",
        ],
        deliverables: "Logos en AI, SVG y PNG, y templates de social media editables en Figma.",
        time: "Semanas 1 y 2",
      },
      {
        number: "02",
        title: "Auditoría de sitios",
        focus: "Revisión de los 4 sitios actuales de Reto para entender qué hay hoy y dónde se rompe la consistencia.",
        items: [
          "Inventario de páginas, contenidos y componentes de cada sitio.",
          "Mapa de inconsistencias: logo, color, tipografía, tono y llamados a la acción.",
        ],
        deliverables: "Documento de auditoría en PDF.",
        time: "Semana 3",
      },
      {
        number: "03",
        title: "Arquitectura de información",
        focus: "Una estructura común para que los sitios se organicen y se conecten de la misma forma.",
        items: [
          "Arquitectura de marca: cómo se relacionan Reto y sus productos (B2C, B2B y especialidades), lista para sumar nuevas especialidades.",
          "Mapa de sitio y navegación propuestos para cada sitio.",
          "1 ronda de ajustes.",
        ],
        deliverables: "Mapas de sitio.",
        time: "Semana 4",
      },
      {
        number: "04",
        title: "Bases de brand kit",
        focus: "La guía de marca mínima para que todos los equipos comuniquen igual.",
        items: [
          "Usos del nuevo logo, paleta de color, tipografías y selección de iconos.",
          "Voz y tono, con ejemplos para público general (B2C) y empresas (B2B).",
          "1 ronda de ajustes.",
        ],
        deliverables: "Brand kit base en PDF.",
        time: "Semana 4",
      },
      {
        number: "05",
        title: "UI kit",
        focus: "Los componentes base para darle la misma identidad a todos los sitios.",
        items: [
          "Estilos de color y tipografía, botones, formularios, tarjetas, navegación, header y footer.",
          "Ejemplo aplicado en 1 página clave para validar el sistema.",
          "1 ronda de ajustes.",
        ],
        deliverables: "UI kit en Figma.",
        time: "Semanas 5 y 6",
      },
    ],
    scheduleTitle: "Cronograma",
    scheduleIntro:
      "El proyecto dura 6 semanas: las dos primeras son para el refresh de marca y, sobre esa base, construimos lo demás. El plazo depende de que el cliente entregue retroalimentación y contenido en tiempo.",
    scheduleHead: ["Semana", "Fase", "Resultado"],
    schedule: [
      { week: "1–2", phase: "Refresh de marca", result: "Logo de Reto, sistema de logos por producto y 3 formatos para social media" },
      { week: "3", phase: "Auditoría de sitios", result: "Inventario y mapa de inconsistencias" },
      { week: "4", phase: "Arquitectura de información y bases de brand kit", result: "Mapas de sitio y guía de marca con voz y tono" },
      { week: "5–6", phase: "UI kit", result: "Componentes en Figma y página de ejemplo" },
    ],
    investmentTitle: "Inversión",
    investmentNote: "Por el paquete completo.",
    payments: [
      { label: "Anticipo (50%)", when: "Al aprobar la propuesta, para iniciar", amount: "2,000 USD" },
      { label: "Liquidación (50%)", when: "A la entrega final", amount: "2,000 USD" },
    ],
    notesTitle: "Notas",
    notes: [
      "Incluye los 4 sitios compartidos; sitios adicionales se cotizan por separado.",
      "Cada entregable incluye 1 ronda de ajustes; rondas adicionales se cotizan por separado.",
      "Para cumplir el plazo, te pido retroalimentación en 48 horas hábiles.",
      "No incluye la implementación o desarrollo de los sitios.",
      "Cualquier pieza fuera de este alcance se cotiza aparte.",
      "Los precios están en dólares estadounidenses.",
      "Si necesitas factura, se agrega el 16% de IVA.",
      "Al liquidar, todos los derechos y archivos fuente pasan a Reto.",
      "Vigencia de la propuesta: 15 días a partir del 17 de diciembre de 2026.",
    ],
    projectsTitle: "Proyectos",
  },
  en: {
    proposal: "Proposal",
    date: "December 17, 2026",
    lead: "Let's give Reto brand consistency, so all its products read as part of the same thing.",
    touchpoint: "Each week we'll have a touch point to review progress, answer questions and gather feedback.",
    scope: "Scope",
    deliverablesLabel: "Deliverables: ",
    phases: [
      {
        number: "01",
        title: "Brand refresh",
        focus: "We update Reto's logo and create one system for all its products. It's the foundation for everything else.",
        items: [
          "Moodboard to set the direction of the refresh.",
          "Reto logo refresh: proportions, construction and legibility.",
          "Logo system for Reto MD, Reto Cardiología and the specialties to come.",
          "3 social media formats with the new logo: post, carousel and story.",
          "1 round of revisions.",
        ],
        deliverables: "Logos in AI, SVG and PNG, and editable social media templates in Figma.",
        time: "Weeks 1 and 2",
      },
      {
        number: "02",
        title: "Website audit",
        focus: "A review of Reto's 4 current sites to understand what exists today and where consistency breaks.",
        items: [
          "Inventory of each site's pages, content and components.",
          "Inconsistency map: logo, color, typography, tone and calls to action.",
        ],
        deliverables: "Audit document in PDF.",
        time: "Week 3",
      },
      {
        number: "03",
        title: "Information architecture",
        focus: "A shared structure so the sites are organized and connected the same way.",
        items: [
          "Brand architecture: how Reto and its products relate (B2C, B2B and specialties), ready to add new specialties.",
          "Proposed sitemap and navigation for each site.",
          "1 round of revisions.",
        ],
        deliverables: "Sitemaps.",
        time: "Week 4",
      },
      {
        number: "04",
        title: "Brand kit basics",
        focus: "The essential brand guide so every team communicates the same way.",
        items: [
          "New logo usage, color palette, typography and icon selection.",
          "Voice and tone, with examples for the general public (B2C) and businesses (B2B).",
          "1 round of revisions.",
        ],
        deliverables: "Base brand kit in PDF.",
        time: "Week 4",
      },
      {
        number: "05",
        title: "UI kit",
        focus: "The base components to give every site the same identity.",
        items: [
          "Color and typography styles, buttons, forms, cards, navigation, header and footer.",
          "Example applied to 1 key page to validate the system.",
          "1 round of revisions.",
        ],
        deliverables: "UI kit in Figma.",
        time: "Weeks 5 and 6",
      },
    ],
    scheduleTitle: "Timeline",
    scheduleIntro:
      "The project takes 6 weeks: the first two are for the brand refresh and, on that foundation, we build the rest. The timeline depends on the client providing feedback and content on time.",
    scheduleHead: ["Week", "Phase", "Result"],
    schedule: [
      { week: "1–2", phase: "Brand refresh", result: "Reto logo, logo system per product and 3 social media formats" },
      { week: "3", phase: "Website audit", result: "Inventory and inconsistency map" },
      { week: "4", phase: "Information architecture and brand kit basics", result: "Sitemaps and brand guide with voice and tone" },
      { week: "5–6", phase: "UI kit", result: "Components in Figma and example page" },
    ],
    investmentTitle: "Investment",
    investmentNote: "For the full package.",
    payments: [
      { label: "Deposit (50%)", when: "Upon approval, to get started", amount: "2,000 USD" },
      { label: "Final payment (50%)", when: "At final delivery", amount: "2,000 USD" },
    ],
    notesTitle: "Notes",
    notes: [
      "Includes the 4 shared sites; additional sites are quoted separately.",
      "Each deliverable includes 1 round of revisions; additional rounds are quoted separately.",
      "To meet the timeline, I ask for feedback within 48 business hours.",
      "Does not include implementing or developing the sites.",
      "Anything outside this scope is quoted separately.",
      "Prices are in US dollars.",
      "If you need an invoice, 16% VAT is added.",
      "Upon final payment, all rights and source files transfer to Reto.",
      "This proposal is valid for 15 days from December 17, 2026.",
    ],
    projectsTitle: "Projects",
  },
};

/** Section wrapper: full-bleed divider, jumbo title (52px on phones so "Condiciones" fits 390px, 80px desktop), then content. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <SectionDivider />
      <section className="flex flex-col gap-10 py-20">
        <JumboTitle>
          <span className="text-[52px] sm:text-[64px] md:text-[80px]">
            <LangText>{title}</LangText>
          </span>
        </JumboTitle>
        {children}
      </section>
    </>
  );
}

const th = "py-2 pr-4 text-left text-[11px] font-normal text-[#6e6e73]";
const td = "py-3 pr-4 align-top";

export default function RetoContent() {
  const { language } = useLanguage();
  const t = copy[useDelayedLanguage(language)];

  return (
    <ContentGrid className="flex flex-col gap-0 pb-24">
      <div className="flex flex-col gap-4 pt-6">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h1 className="text-[48px] font-bold leading-none text-[#1d1d1d]">Reto</h1>
          <p className="text-[21px] text-[#6e6e73]">
            /{" "}
            <span className="text-[#1d1d1d]">
              <LangText>{t.proposal}</LangText>
            </span>
          </p>
        </div>
        <p className="text-[11px] text-[#6e6e73]">
          <LangText>{t.date}</LangText>
        </p>
      </div>

      {/* Hero (Figma "Hero", node 3805:6792): lead, phase timeline, touch-point note */}
      <div className="flex flex-col gap-6 py-10">
        <div className="flex flex-col gap-10 md:flex-row md:gap-20">
          <div className="flex-1 pb-4">
            <p className="text-[28px] text-[#111]">
              <LangText>{t.lead}</LangText>
            </p>
          </div>
          <div className="hidden flex-1 md:block" />
        </div>

        <ol className="flex flex-col gap-6 md:flex-row md:gap-0">
          {t.phases.map((phase, i) => (
            <li key={phase.number} className="flex flex-1 flex-col gap-2">
              <div className="flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/reto/timeline-dot.svg" alt="" width={20} height={20} className="shrink-0" />
                {i < t.phases.length - 1 && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/design/reto/timeline-line.svg" alt="" className="hidden h-px flex-1 md:block" />
                )}
              </div>
              <div className="flex flex-col gap-[10px] md:pr-6">
                <p className="text-[21px] text-[#1d1d1d]">
                  <LangText line={i}>{phase.title}</LangText>
                </p>
                <p className="text-[16px] leading-[18.5px] tracking-[0.16px] text-[#6e6e73]">
                  <LangText line={i} col={1}>
                    {phase.focus}
                  </LangText>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-10 md:flex-row md:gap-20">
          <div className="flex-1 pb-4">
            <BodyText className="leading-[18.5px]">
              <LangText line={1}>{t.touchpoint}</LangText>
            </BodyText>
          </div>
          <div className="hidden flex-1 md:block" />
        </div>
      </div>

      <Section title={t.scope}>
        <div className="flex flex-col gap-10 md:gap-20">
          {t.phases.map((phase, i) => (
            <div
              key={phase.number}
              className={`flex flex-col gap-10 md:flex-row md:gap-20 ${i > 0 ? "border-t border-[#6e6e73] pt-10 md:pt-20" : ""}`}
            >
              <div className="flex flex-1 flex-col gap-4">
                <p className="text-[21px] text-[#6e6e73]">{phase.number}</p>
                <Subtitle24>
                  <LangText>{phase.title}</LangText>
                </Subtitle24>
                <FocusText>
                  <LangText line={1}>{phase.focus}</LangText>
                </FocusText>
              </div>
              <div className="flex flex-1 flex-col gap-6">
                <ContentBorderedItem>
                  <ul className="flex flex-col gap-2 text-[16px] tracking-[0.16px] text-[#6e6e73]">
                    {phase.items.map((item, j) => (
                      <li key={j}>
                        <LangText line={j}>{item}</LangText>
                      </li>
                    ))}
                  </ul>
                </ContentBorderedItem>
                {phase.deliverables && (
                  <BodyText>
                    <LangText line={phase.items.length}>
                      <span className="font-bold text-[#1d1d1d]">{t.deliverablesLabel}</span>
                      {phase.deliverables}
                    </LangText>
                  </BodyText>
                )}
                <p className="text-[16px] italic tracking-[0.16px] text-[#6e6e73]">
                  <LangText line={phase.items.length + 1}>{phase.time}</LangText>
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t.scheduleTitle}>
        <div className="w-full md:w-[480px]">
          <BodyText>
            <LangText>{t.scheduleIntro}</LangText>
          </BodyText>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[16px] tracking-[0.16px]">
            <thead>
              <tr className="border-b border-[#6e6e73]">
                {t.scheduleHead.map((h) => (
                  <th key={h} className={th}>
                    <LangText>{h}</LangText>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[#6e6e73]">
              {t.schedule.map((row, i) => (
                <tr key={i} className="border-b border-black/10">
                  <td className={`${td} text-[#1d1d1d] whitespace-nowrap`}>{row.week}</td>
                  <td className={td}>
                    <LangText line={i + 1}>{row.phase}</LangText>
                  </td>
                  <td className={td}>
                    <LangText line={i + 1} col={1}>
                      {row.result}
                    </LangText>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title={t.investmentTitle}>
        <div className="flex flex-col gap-10 md:flex-row md:gap-20">
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-[48px] font-bold leading-none text-[#1d1d1d]">4,000 USD</p>
            <FocusText>
              <LangText>{t.investmentNote}</LangText>
            </FocusText>
          </div>
          <div className="flex flex-1 flex-col">
            {t.payments.map((p, i) => (
              <div key={i} className="flex items-start justify-between gap-4 border-b border-[#6e6e73] py-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[18px] font-bold text-[#1d1d1d]">
                    <LangText line={i * 2}>{p.label}</LangText>
                  </p>
                  <BodyText>
                    <LangText line={i * 2 + 1}>{p.when}</LangText>
                  </BodyText>
                </div>
                <p className="text-[21px] text-[#1d1d1d] whitespace-nowrap">{p.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title={t.notesTitle}>
        <ContentBorderedItem>
          <ul className="flex max-w-3xl flex-col gap-2 text-[16px] tracking-[0.16px] text-[#6e6e73]">
            {t.notes.map((c, i) => (
              <li key={i}>
                <LangText line={i}>{c}</LangText>
              </li>
            ))}
          </ul>
        </ContentBorderedItem>
      </Section>

      <SectionDivider />
      <section className="flex flex-col gap-8 pt-20">
        <Subtitle24>
          <LangText>{t.projectsTitle}</LangText>
        </Subtitle24>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.href} project={project} />
          ))}
        </div>
      </section>
    </ContentGrid>
  );
}
