import type { ReactNode } from "react";
import ContentGrid from "@/components/ContentGrid";
import ProjectCard from "@/components/ProjectCard";
import { HeroIntro, HeroLead, HeroMeta } from "@/components/caseStudy/Hero";
import {
  JumboTitle,
  Subtitle24,
  FocusText,
  BodyText,
  ContentBorderedItem,
  SectionDivider,
} from "@/components/caseStudy/Typography";
import { projects } from "@/lib/projects";

/**
 * Propuesta para Gane: estructura de la propuesta de El Pulso
 * (/elpulsodelasdivisas) con los estilos del Brand Kit de Pulso
 * (/pulso/brandkit). El contenido sale de la cotización trabajada en Claude Docs.
 */

type Phase = {
  number: string;
  title: string;
  focus: string;
  items: string[];
  deliverables?: string;
  time: string;
};

const phases: Phase[] = [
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
      "Templates con la estructura y el estilo de Gane, listos para que el equipo vacíe su información, por ejemplo el deck para la ronda de inversión.",
    items: [
      "Templates de presentación editables.",
      "Pase final de diseño al deck una vez que tenga contenido.",
      "1 ronda de ajustes.",
    ],
    time: "Semana 3, y el pase final al recibir contenido",
  },
  {
    number: "03",
    title: "Templates para social media",
    focus: "Plantillas editables alineadas al brand kit, dos variantes de cada formato.",
    items: ["Post (2 variantes).", "Carrusel (2 variantes).", "Story (2 variantes).", "1 ronda de ajustes."],
    time: "Semanas 3 y 4",
  },
  {
    number: "04",
    title: "Diseño y desarrollo del sitio web gane.com",
    focus: "Rediseño y desarrollo de gane.com aplicando la nueva identidad.",
    items: ["Hasta 5 páginas.", "Responsivo (desktop y mobile).", "1 ronda de ajustes."],
    time: "Semanas 4 a 6",
  },
];

const schedule = [
  { week: "1", phase: "Moodboard y propuestas de logotipo", result: "Dirección de marca y 2 logotipos" },
  { week: "2", phase: "Ajustes y brand kit", result: "Brand kit en PDF y archivos del logo" },
  { week: "3", phase: "Templates de presentación", result: "Templates listos para llenar" },
  { week: "3–4", phase: "Templates para social media", result: "Post, carrusel y story" },
  { week: "4–6", phase: "Diseño y desarrollo de gane.com", result: "Sitio de hasta 5 páginas, responsivo" },
  { week: "Al recibir contenido", phase: "Pase final de diseño al deck", result: "Deck de inversión pulido" },
];

const payments = [
  { label: "Anticipo (50%)", when: "Al aprobar la propuesta, para iniciar", amount: "2,000 USD" },
  { label: "Liquidación (50%)", when: "A la entrega final", amount: "2,000 USD" },
];

const conditions = [
  "Cada entregable (logotipo, presentaciones, social media y sitio web) incluye 1 ronda de ajustes; rondas adicionales se cotizan por separado.",
  "Las revisiones del cliente se entregan en un máximo de 48 horas hábiles para mantener el plazo.",
  "El sitio web incluye diseño y desarrollo; hosting y dominio no están incluidos.",
  "El contenido (textos, fotografía y datos del deck) lo proporciona el cliente.",
  "Cualquier pieza fuera de este alcance se cotiza aparte.",
  "Los precios están en dólares estadounidenses y no incluyen IVA.",
  "Vigencia de la propuesta: 15 días a partir de su fecha.",
];

/** Section wrapper: full-bleed divider, jumbo title (52px on phones so "Condiciones" fits 390px, 80px desktop), then content. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <SectionDivider />
      <section className="flex flex-col gap-10 py-20">
        <JumboTitle>
          <span className="text-[52px] sm:text-[64px] md:text-[80px]">{title}</span>
        </JumboTitle>
        {children}
      </section>
    </>
  );
}

const th = "py-2 pr-4 text-left text-[11px] font-normal text-[#6e6e73]";
const td = "py-3 pr-4 align-top";

export default function GanePage() {
  return (
    <ContentGrid className="flex flex-col gap-0 pb-24">
      <div className="flex flex-col gap-4 pt-6">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-[48px] font-bold leading-none text-[#1d1d1d]">Gane</h1>
          <p className="text-[21px] text-[#6e6e73]">
            / <span className="text-[#1d1d1d]">Propuesta</span>
          </p>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col gap-10 py-10 md:flex-row md:gap-20">
        <div className="flex flex-1 flex-col gap-6">
          <HeroIntro>
            <HeroLead>Construyamos la identidad de Gane y llevémosla a su sitio, sus redes y sus presentaciones.</HeroLead>
            <BodyText>
              Empezamos por el brand kit y, sobre esa base, diseñamos las presentaciones, los templates para social
              media y el nuevo gane.com. Cada semana tendremos un touch point para revisar avances, resolver dudas y
              recibir retroalimentación.
            </BodyText>
          </HeroIntro>
          <HeroMeta
            items={[
              { label: "Cliente", value: "Gane" },
              { label: "Duración", value: "4 a 6 semanas" },
              { label: "Inversión", value: "4,000 USD + IVA" },
            ]}
          />
        </div>
        <div className="hidden flex-1 md:block" />
      </div>

      <Section title="Alcance">
        <div className="flex flex-col gap-10 md:gap-20">
          {phases.map((phase, i) => (
            <div
              key={phase.number}
              className={`flex flex-col gap-10 md:flex-row md:gap-20 ${i > 0 ? "border-t border-[#6e6e73] pt-10 md:pt-20" : ""}`}
            >
              <div className="flex flex-1 flex-col gap-4">
                <p className="text-[21px] text-[#6e6e73]">{phase.number}</p>
                <Subtitle24>{phase.title}</Subtitle24>
                <FocusText>{phase.focus}</FocusText>
              </div>
              <div className="flex flex-1 flex-col gap-6">
                <ContentBorderedItem>
                  <ul className="flex flex-col gap-2 text-[16px] tracking-[0.16px] text-[#6e6e73]">
                    {phase.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ContentBorderedItem>
                {phase.deliverables && (
                  <BodyText>
                    <span className="font-bold text-[#1d1d1d]">Entregables: </span>
                    {phase.deliverables}
                  </BodyText>
                )}
                <p className="text-[11px] text-[#6e6e73]">{phase.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Cronograma">
        <div className="w-full md:w-[480px]">
          <BodyText>
            El proyecto dura de 4 a 6 semanas y se entrega en este orden: brand kit, presentaciones, social media y
            sitio web. El plazo depende de que el cliente entregue retroalimentación y contenido en tiempo.
          </BodyText>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[16px] tracking-[0.16px]">
            <thead>
              <tr className="border-b border-[#6e6e73]">
                <th className={th}>Semana</th>
                <th className={th}>Fase</th>
                <th className={th}>Resultado</th>
              </tr>
            </thead>
            <tbody className="text-[#6e6e73]">
              {schedule.map((row) => (
                <tr key={row.phase} className="border-b border-black/10">
                  <td className={`${td} text-[#1d1d1d] whitespace-nowrap`}>{row.week}</td>
                  <td className={td}>{row.phase}</td>
                  <td className={td}>{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Inversión">
        <div className="flex flex-col gap-10 md:flex-row md:gap-20">
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-[48px] font-bold leading-none text-[#1d1d1d]">4,000 USD</p>
            <FocusText>+ IVA, por el paquete completo.</FocusText>
          </div>
          <div className="flex flex-1 flex-col">
            {payments.map((p) => (
              <div key={p.label} className="flex items-start justify-between gap-4 border-b border-[#6e6e73] py-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[18px] font-bold text-[#1d1d1d]">{p.label}</p>
                  <BodyText>{p.when}</BodyText>
                </div>
                <p className="text-[21px] text-[#1d1d1d] whitespace-nowrap">{p.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Condiciones">
        <ContentBorderedItem>
          <ul className="flex max-w-3xl flex-col gap-2 text-[16px] tracking-[0.16px] text-[#6e6e73]">
            {conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </ContentBorderedItem>
      </Section>

      <SectionDivider />
      <section className="flex flex-col gap-8 pt-20">
        <Subtitle24>Proyectos</Subtitle24>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.href} project={project} />
          ))}
        </div>
      </section>
    </ContentGrid>
  );
}
