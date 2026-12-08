"use client";

import type { ReactNode } from "react";
import ContentGrid from "@/components/ContentGrid";
import ProjectCard from "@/components/ProjectCard";
import { HeroIntro, HeroLead } from "@/components/caseStudy/Hero";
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
 * Propuesta para Gane: estructura de la propuesta de El Pulso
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
  intro: string;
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
    date: "4 de diciembre de 2026",
    lead: "Construyamos la identidad de Gane y llevémosla a su sitio, sus redes y sus presentaciones.",
    intro:
      "Empezamos por el brand kit y, sobre esa base, diseñamos las presentaciones, los templates para social media y el nuevo gane.com. Cada semana tendremos un touch point para revisar avances, resolver dudas y recibir retroalimentación.",
    scope: "Alcance",
    deliverablesLabel: "Entregables: ",
    phases: [
      {
        number: "01",
        title: "Brand kit",
        focus: "Definimos la identidad visual de Gane, el punto de partida para todo lo demás.",
        items: [
          "Moodboard para definir la dirección de marca.",
          "Dos propuestas de logotipo.",
          "1 ronda de ajustes, en caso de ser necesaria.",
          "Brand kit con paleta de colores, tipografías, uso de iconos, usos correctos del logo y 3 casos de uso.",
        ],
        deliverables: "Brand kit en PDF y archivos del logotipo en AI, SVG y PNG.",
        time: "Semanas 1 y 2",
      },
      {
        number: "02",
        title: "Templates de presentación",
        focus:
          "Templates con la estructura y el estilo de Gane, diseñados con el contenido de su deck para la ronda de inversión.",
        items: [
          "Templates de presentación editables.",
          "Deck de inversión diseñado con su contenido.",
          "1 ronda de ajustes.",
        ],
        deliverables: "Templates de presentación editables en Figma.",
        time: "Semana 3",
      },
      {
        number: "03",
        title: "Templates para social media",
        focus: "Plantillas editables alineadas al brand kit, dos variantes de cada formato.",
        items: ["Post (2 variantes).", "Carrusel (2 variantes).", "Story (2 variantes).", "1 ronda de ajustes."],
        deliverables: "Templates editables en Figma.",
        time: "Semanas 3 y 4",
      },
      {
        number: "04",
        title: "Diseño y desarrollo del sitio web gane.com",
        focus: "Rediseño y desarrollo de gane.com aplicando la nueva identidad.",
        items: ["Hasta 5 páginas.", "Responsivo (desktop y mobile).", "1 ronda de ajustes."],
        time: "Semanas 4 a 6",
      },
    ],
    scheduleTitle: "Cronograma",
    scheduleIntro:
      "El proyecto dura de 4 a 6 semanas y se entrega en este orden: brand kit, presentaciones, social media y sitio web. El plazo depende de que el cliente entregue retroalimentación y contenido en tiempo.",
    scheduleHead: ["Semana", "Fase", "Resultado"],
    schedule: [
      { week: "1", phase: "Moodboard y propuestas de logotipo", result: "Dirección de marca y 2 logotipos" },
      { week: "2", phase: "Ajustes y brand kit", result: "Brand kit en PDF y archivos del logo" },
      { week: "3", phase: "Templates de presentación con el contenido del deck", result: "Templates y deck de inversión" },
      { week: "3–4", phase: "Templates para social media", result: "Post, carrusel y story" },
      { week: "4–6", phase: "Diseño y desarrollo de gane.com", result: "Sitio de hasta 5 páginas, responsivo" },
    ],
    investmentTitle: "Inversión",
    investmentNote: "Por el paquete completo.",
    payments: [
      { label: "Anticipo (50%)", when: "Al aprobar la propuesta, para iniciar", amount: "2,000 USD" },
      { label: "Liquidación (50%)", when: "A la entrega final", amount: "2,000 USD" },
    ],
    notesTitle: "Notas",
    notes: [
      "Cada entregable (logotipo, presentaciones, social media y sitio web) incluye 1 ronda de ajustes; rondas adicionales se cotizan por separado.",
      "Para cumplir el plazo, te pido retroalimentación en 48 horas hábiles.",
      "El sitio web incluye diseño y desarrollo; hosting y dominio no están incluidos.",
      "El contenido (textos, fotografía y datos del deck) lo proporciona el cliente.",
      "Cualquier pieza fuera de este alcance se cotiza aparte.",
      "Los precios están en dólares estadounidenses.",
      "Si necesitas factura, se agrega el 16% de IVA.",
      "Al liquidar, todos los derechos y archivos fuente pasan a Gane.",
      "Vigencia de la propuesta: 15 días a partir del 4 de diciembre de 2026.",
    ],
    projectsTitle: "Proyectos",
  },
  en: {
    proposal: "Proposal",
    date: "December 4, 2026",
    lead: "Let's build Gane's identity and bring it to its website, social media and presentations.",
    intro:
      "We start with the brand kit and, on that foundation, design the presentations, the social media templates and the new gane.com. Each week we'll have a touch point to review progress, answer questions and gather feedback.",
    scope: "Scope",
    deliverablesLabel: "Deliverables: ",
    phases: [
      {
        number: "01",
        title: "Brand kit",
        focus: "We define Gane's visual identity, the starting point for everything else.",
        items: [
          "Moodboard to set the brand direction.",
          "Two logo proposals.",
          "1 round of revisions, if needed.",
          "Brand kit with color palette, typography, icon usage, correct logo usage and 3 use cases.",
        ],
        deliverables: "Brand kit in PDF and logo files in AI, SVG and PNG.",
        time: "Weeks 1 and 2",
      },
      {
        number: "02",
        title: "Presentation templates",
        focus: "Templates with Gane's structure and style, designed with the content of its investment round deck.",
        items: ["Editable presentation templates.", "Investment deck designed with its content.", "1 round of revisions."],
        deliverables: "Editable presentation templates in Figma.",
        time: "Week 3",
      },
      {
        number: "03",
        title: "Social media templates",
        focus: "Editable templates aligned with the brand kit, two variants of each format.",
        items: ["Post (2 variants).", "Carousel (2 variants).", "Story (2 variants).", "1 round of revisions."],
        deliverables: "Editable templates in Figma.",
        time: "Weeks 3 and 4",
      },
      {
        number: "04",
        title: "gane.com website design and development",
        focus: "Redesign and development of gane.com applying the new identity.",
        items: ["Up to 5 pages.", "Responsive (desktop and mobile).", "1 round of revisions."],
        time: "Weeks 4 to 6",
      },
    ],
    scheduleTitle: "Timeline",
    scheduleIntro:
      "The project takes 4 to 6 weeks and is delivered in this order: brand kit, presentations, social media and website. The timeline depends on the client providing feedback and content on time.",
    scheduleHead: ["Week", "Phase", "Result"],
    schedule: [
      { week: "1", phase: "Moodboard and logo proposals", result: "Brand direction and 2 logos" },
      { week: "2", phase: "Revisions and brand kit", result: "Brand kit in PDF and logo files" },
      { week: "3", phase: "Presentation templates with the deck content", result: "Templates and investment deck" },
      { week: "3–4", phase: "Social media templates", result: "Post, carousel and story" },
      { week: "4–6", phase: "gane.com design and development", result: "Responsive site of up to 5 pages" },
    ],
    investmentTitle: "Investment",
    investmentNote: "For the full package.",
    payments: [
      { label: "Deposit (50%)", when: "Upon approval, to get started", amount: "2,000 USD" },
      { label: "Final payment (50%)", when: "At final delivery", amount: "2,000 USD" },
    ],
    notesTitle: "Notes",
    notes: [
      "Each deliverable (logo, presentations, social media and website) includes 1 round of revisions; additional rounds are quoted separately.",
      "To meet the timeline, I ask for feedback within 48 business hours.",
      "The website includes design and development; hosting and domain are not included.",
      "Content (copy, photography and deck data) is provided by the client.",
      "Anything outside this scope is quoted separately.",
      "Prices are in US dollars.",
      "If you need an invoice, 16% VAT is added.",
      "Upon final payment, all rights and source files transfer to Gane.",
      "This proposal is valid for 15 days from December 4, 2026.",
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

export default function GaneContent() {
  const { language } = useLanguage();
  const t = copy[useDelayedLanguage(language)];

  return (
    <ContentGrid className="flex flex-col gap-0 pb-24">
      <div className="flex flex-col gap-4 pt-6">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h1 className="text-[48px] font-bold leading-none text-[#1d1d1d]">Gane</h1>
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

      {/* Hero */}
      <div className="flex flex-col gap-10 py-10 md:flex-row md:gap-20">
        <div className="flex flex-1 flex-col gap-6">
          <HeroIntro>
            <HeroLead>
              <LangText>{t.lead}</LangText>
            </HeroLead>
            <BodyText>
              <LangText line={1}>{t.intro}</LangText>
            </BodyText>
          </HeroIntro>
        </div>
        <div className="hidden flex-1 md:block" />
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
