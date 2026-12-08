import { Fragment, type ReactNode } from "react";
import ContentGrid from "@/components/ContentGrid";
import LateralMenu, { type MenuSection } from "./LateralMenu";
import BrandTabs from "@/components/BrandTabs";
import Content2, { Content2Item } from "@/components/caseStudy/Content2";
import { HeroIntro, HeroLead } from "@/components/caseStudy/Hero";
import { Subtitle24, FocusText, BodyText, SectionDivider } from "@/components/caseStudy/Typography";

/** Image files are named after the Figma frame they fill (Logo_1 → Logo_1.jpg, etc.). */
const img = (name: string) => `/design/elpulsodelasdivisas/Images/${name}.jpg`;

/** Jumbo titles are 80px per Figma; step down on phones so "Tipografía" fits a 390px screen. */
function Title({ children }: { children: ReactNode }) {
  return <span className="text-[64px] md:text-[80px]">{children}</span>;
}

/** Body/sm paragraph block; each entry is separated by a blank line, as in the Figma text layers. */
function Body({ paragraphs }: { paragraphs: ReactNode[] }) {
  return (
    <BodyText>
      {paragraphs.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              <br />
              <br />
            </>
          )}
          {p}
        </Fragment>
      ))}
    </BodyText>
  );
}

/** Left column of a Content2Item: optional Subtitle24, Focus (28px), then body content. */
function ItemText({ title, focus, children }: { title?: ReactNode; focus: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 pb-4">
      {title && <Subtitle24>{title}</Subtitle24>}
      <FocusText>{focus}</FocusText>
      {children}
    </div>
  );
}

/** Several 16:9 images stacked vertically (Tipografía, Layout). */
function ImageStack({ names, alts }: { names: string[]; alts: string[] }) {
  return (
    <div className="flex w-full flex-col gap-10">
      {names.map((name, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={name} src={img(name)} alt={alts[i]} className="w-full h-auto object-contain" />
      ))}
    </div>
  );
}

/** "Incorrecto" / "Correcto" group in Usos correctos: H/4 (21px bold) heading over numbered rules. */
function RuleGroup({ heading, rules }: { heading: string; rules: { title: string; body: string }[] }) {
  return (
    <div className="flex flex-col gap-2 text-[#1d1d1d]">
      <p className="text-[21px] font-bold">{heading}</p>
      <div className="flex flex-col gap-4 border-l border-[#909096] pl-4 text-[16px] leading-[18.5px] tracking-[0.16px]">
        {rules.map((rule, i) => (
          <div key={rule.title} className="flex flex-col gap-2">
            <p className="font-bold">
              {i + 1}. {rule.title}
            </p>
            <p>{rule.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Motion videos and social-media composites for the Motions / Podcast / Social media blocks. */
const motion = (name: string) => `/design/elpulsodelasdivisas/Pulso_Motions/${name}.mp4`;
const social = (name: string) => `/design/elpulsodelasdivisas/Images_BrandKit/${name}.jpg`;

/** 16:9 media slot (Figma: 580 × 326.25): looping muted video or image. */
function Media({ video, image, alt }: { video?: string; image?: string; alt: string }) {
  return video ? (
    <video
      src={video}
      aria-label={alt}
      className="aspect-video w-full object-cover"
      autoPlay
      loop
      muted
      playsInline
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt={alt} className="aspect-video w-full object-cover" />
  );
}

type PairItem = { title: string; video?: string; image?: string; alt: string; paragraphs: ReactNode[] };

/** "Items" row of the newer blocks: two items side by side, each media over H/3 title + Body/sm. */
function PairRow({ items }: { items: [PairItem, PairItem] }) {
  return (
    <div className="grid grid-cols-1 gap-10 border-t border-[#909096] pt-10 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="flex flex-col gap-10">
          <Media video={item.video} image={item.image} alt={item.alt} />
          <div className="flex flex-col gap-4">
            <Subtitle24>{item.title}</Subtitle24>
            <Body paragraphs={item.paragraphs} />
          </div>
        </div>
      ))}
    </div>
  );
}

type ColorSpec = { name: string; hex: string; rgb: string; cmyk: string };

/** One color in the Colores grid: bold name over hex / RGB / CMYK. */
function ColorValue({ color }: { color: ColorSpec }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-bold text-[#1d1d1d]">{color.name}</p>
      <div className="flex flex-col gap-1 text-[#6e6e73]">
        <p>{color.hex}</p>
        <p>{color.rgb}</p>
        <p>{color.cmyk}</p>
      </div>
    </div>
  );
}

// Values taken from the Color_1 swatch image.
const mainColors: ColorSpec[] = [
  { name: "Magma", hex: "#FF6E4A", rgb: "R255, G110, B74", cmyk: "C0, M57, Y71, K0" },
  { name: "Navy", hex: "#0F2844", rgb: "R15, G40, B68", cmyk: "C78, M41, Y0, K73" },
];

const scale: ColorSpec[] = [
  { name: "00", hex: "#18181A", rgb: "R24, G24, B26", cmyk: "C8, M8, Y0, K90" },
  { name: "01", hex: "#0F2844", rgb: "R15, G40, B68", cmyk: "C78, M41, Y0, K73" },
  { name: "02", hex: "#36475B", rgb: "R54, G71, B91", cmyk: "C41, M22, Y0, K64" },
  { name: "03", hex: "#657485", rgb: "R101, G116, B133", cmyk: "C24, M13, Y0, K48" },
  { name: "04", hex: "#96A0AB", rgb: "R150, G160, B171", cmyk: "C12, M6, Y0, K33" },
  { name: "05", hex: "#C2C9D1", rgb: "R194, G201, B209", cmyk: "C7, M4, Y0, K18" },
  { name: "06", hex: "#E3E9EF", rgb: "R227, G233, B239", cmyk: "C5, M3, Y0, K6" },
  { name: "07", hex: "#FFFFFF", rgb: "R255, G255, B255", cmyk: "C0, M0, Y0, K0" },
];

/**
 * El Pulso Brand Kit, built with the shared case-study components (as in
 * the Bando/INE pages) from the Figma frame "Brand Kit" (node 3670:56256).
 * Copy is taken from that frame.
 */
const MENU: MenuSection[] = [
  { id: "logos", label: "Logos" },
  { id: "color", label: "Color" },
  { id: "tipografia", label: "Tipografía" },
  { id: "iconos", label: "Iconos" },
  { id: "layout", label: "Layout" },
  { id: "social-media", label: "Social Media" },
  { id: "motions", label: "Motions" },
  { id: "podcast", label: "Podcast" },
];

export default function BrandKit() {
  return (
    <ContentGrid className="flex flex-col gap-0 pb-24">
      <div className="flex flex-col gap-4 pt-6">
        <BrandTabs />
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-[48px] font-bold leading-none text-[#1d1d1d]">Pulso</h1>
          <p className="text-[21px] text-[#6e6e73]">
            / <span className="text-[#1d1d1d]">Brand kit</span>
          </p>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col gap-10 py-10 md:flex-row md:gap-20">
        <div className="flex flex-1 flex-col gap-4">
          <HeroIntro>
            <HeroLead>Aquí están las bases para construir y hacer crecer Pulso.</HeroLead>
            <Body
              paragraphs={[
                "Todo lo que diseñemos de aquí en adelante parte de este documento.",
                "Encontrarás el logo, los colores, la tipografía, los iconos, los layouts y ejemplos de cómo usarlos.",
                <a
                  key="dl"
                  href="/design/elpulsodelasdivisas/Pulso_BrandKit.zip"
                  download
                  className="underline underline-offset-2 hover:text-[#1d1d1d] transition-colors"
                >
                  Descarga Brand kit
                </a>,
              ]}
            />
          </HeroIntro>
        </div>
        <div className="hidden flex-1 md:block" />
      </div>

      {/* Lateral menu (desktop only) beside the sections. On desktop a single
          full-bleed divider sits above the menu + content row; the sections'
          own dividers span only the content column, so they never cross the
          menu or overflow the viewport. Mobile is unchanged. */}
      <div className="hidden lg:block">
        <SectionDivider />
      </div>
      <div className="flex items-start">
        <aside className="hidden w-[144px] shrink-0 self-stretch pt-20 lg:block">
          <LateralMenu sections={MENU} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col lg:[&_hr]:ml-0 lg:[&_hr]:w-full lg:[&>section:first-child>hr]:hidden">
          <section id="logos" className="scroll-mt-[88px]">
          <Content2 title={<Title>Logo</Title>}>
            <Content2Item first image={{ src: img("Logo_1"), alt: "Logo de Pulso" }}>
              <ItemText focus="Una vela japonesa marcando el centro de la información, con pulsaciones que salen de él, marcando el Pulso.">
                <Body
                  paragraphs={[
                    "La vela japonesa es la forma más común de leer el precio de los mercados en una gráfica, así que es un elemento que nuestra audiencia reconoce de inmediato.",
                    "La pusimos dentro de un círculo, que representa el punto de origen: el lugar desde donde parte la lectura de cada día. A los costados, las barras funcionan como ondas que salen del círculo y hacen que se vea como si estuviera latiendo, una referencia directa al nombre de la marca: Pulso.",
                    "Es un logo simple a propósito: se reconoce en tamaños pequeños, funciona en un solo color y deja claro desde el primer vistazo que hablamos de mercados.",
                  ]}
                />
              </ItemText>
            </Content2Item>

            <Content2Item image={{ src: img("Logo_2"), alt: "Versiones del logo en Magma y Navy" }}>
              <ItemText
                title="Contrastes"
                focus="Magma para llamar la atención, Navy para dar confianza, juntos dan equilibrio y proyectan frescura y dinamismo sin perder la seriedad del contenido."
              >
                <Body
                  paragraphs={[
                    <>
                      El logo vive en dos combinaciones principales:
                      <br />
                      Navy sobre Magma y Magma sobre Navy.
                    </>,
                    "El Magma es el color atrevido, el que hace que la marca se note en un feed.",
                    "El Navy es el sobrio, el que nos acerca a la seriedad que espera un tesorero o un director financiero. Juntos proyectan lo que buscamos: una marca dinámica, que toma postura todos los días, pero en la que se puede confiar.",
                    <>
                      En cada combinación hay tres versiones:
                      <br />
                      el isotipo, el logo y el logo con el slogan “El Pulso de las divisas”.
                    </>,
                  ]}
                />
              </ItemText>
            </Content2Item>

            <Content2Item image={{ src: img("Logo_3"), alt: "Retícula de construcción y área de protección del logo" }}>
              <ItemText title="Estructura" focus="Cada parte del logo está construida sobre una retícula simétrica.">
                <Body
                  paragraphs={[
                    "El isotipo parte de dos círculos concéntricos y de una retícula de líneas que define el grosor de las barras, el ancho de la vela y la separación entre cada elemento. Gracias a eso, el logo se puede reconstruir con precisión y mantiene sus proporciones en cualquier tamaño.",
                    "Para el área de protección usamos el propio isotipo como medida: es el espacio mínimo que debe quedar libre alrededor del logo, sin textos, imágenes ni otros elementos.",
                  ]}
                />
              </ItemText>
            </Content2Item>

            <Content2Item image={{ src: img("Logo_4"), alt: "Usos correctos e incorrectos del logo" }}>
              <ItemText title="Usos correctos" focus="El logo solo funciona si se usa siempre igual.">
                <BodyText>
                  Cada vez que el logo cambia de forma, la marca pierde reconocimiento. Estas son las reglas básicas
                  para aplicarlo:
                </BodyText>
                <div className="flex flex-col gap-8">
                  <RuleGroup
                    heading="Incorrecto"
                    rules={[
                      {
                        title: "Acomodar los elementos en vertical.",
                        body: "El isotipo siempre va a la izquierda del texto y a la misma altura. Apilarlos crea una versión del logo que no existe y cambia la forma en que se lee.",
                      },
                      {
                        title: "Cambiar el orden horizontal.",
                        body: "Primero va el isotipo y después el nombre. Si se invierten, parecen dos elementos separados y se rompe el orden de lectura.",
                      },
                      {
                        title: "Distorsionar el logo.",
                        body: "Estirarlo o comprimirlo deforma el círculo y la tipografía. Si necesitas que ocupe menos espacio, escálalo de forma proporcional o usa solo el isotipo.",
                      },
                    ]}
                  />
                  <RuleGroup
                    heading="Correcto"
                    rules={[
                      {
                        title: "Logo horizontal.",
                        body: "Es la versión principal y la que usamos en la mayoría de las piezas.",
                      },
                      {
                        title: "Solo el isotipo.",
                        body: "Para espacios pequeños o cuadrados, como avatares y miniaturas, o cuando el nombre ya aparece en la pieza.",
                      },
                      {
                        title: "Solo el texto.",
                        body: "Para espacios muy horizontales o cuando el isotipo ya está presente en otra parte del diseño.",
                      },
                      {
                        title: "Contrastes correctos.",
                        body: "Garantizar la lectura correcta de nuestro logotipo.",
                      },
                    ]}
                  />
                </div>
              </ItemText>
            </Content2Item>

            <Content2Item image={{ src: img("Logo_5"), alt: "Tamaños mínimos del logo" }}>
              <ItemText title="Tamaños mínimos" focus="Si el logo no se lee, no sirve.">
                <Body
                  paragraphs={[
                    "Debajo de cierto tamaño, los detalles del isotipo se pierden y el texto deja de leerse con claridad, sobre todo en el celular, que es donde más nos consumen.",
                    "Respetar el tamaño mínimo asegura que la marca se reconozca igual en una portada de podcast que en la foto de perfil de WhatsApp.",
                    "Tamaño mínimo: isotipo 16 px · logotipo 20 px · texto 20 px.",
                  ]}
                />
              </ItemText>
            </Content2Item>
          </Content2>
          </section>

          <section id="color" className="scroll-mt-[88px]">
          <Content2 title={<Title>Color</Title>}>
            <Content2Item first image={{ src: img("Color_1"), alt: "Paleta de color de Pulso" }}>
              <ItemText title="Paleta" focus="Sobria para dar confianza, con un acento que no pasa desapercibido.">
                <Body
                  paragraphs={[
                    "El Navy es la base de la marca: transmite la seguridad y la seriedad que espera una audiencia que toma decisiones con dinero.",
                    "El Magma es el acento: lo usamos para destacar la cifra, el dato clave o la postura del día.",
                    "Alrededor de ellos hay una escala de grises azulados para fondos, textos y tablas, que ordena la información sin competir con los colores principales.",
                  ]}
                />
                <div className="flex flex-col gap-4 pt-6">
                  <Subtitle24>Colores</Subtitle24>
                  {/* Container query: 4 columns only when the text column is wide enough (Figma: 580px) to keep CMYK on one line. */}
                  <div className="@container flex flex-col gap-10 text-[16px] leading-[18.5px] tracking-[0.16px]">
                    <div className="grid grid-cols-2 gap-x-4 border-b border-[#909096] pb-8">
                      {mainColors.map((c) => (
                        <ColorValue key={c.name} color={c} />
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-10 @[560px]:grid-cols-4">
                      {scale.map((c) => (
                        <ColorValue key={c.name} color={c} />
                      ))}
                    </div>
                  </div>
                </div>
              </ItemText>
            </Content2Item>

            <Content2Item image={{ src: img("Color_2"), alt: "Combinaciones de color permitidas para el isotipo" }}>
              <ItemText title="Usos" focus="Un buen contraste es lo que hace que la marca se lea en cualquier fondo.">
                <Body
                  paragraphs={[
                    "Solo usamos las combinaciones que mantienen el logo legible:",
                    "Magma sobre Navy, Navy sobre Magma, Magma o Navy sobre blanco y blanco sobre Navy.",
                    "Evitamos el Magma sobre los grises intermedios y el logo directo sobre fotografías: en esos casos el contraste baja y el isotipo pierde definición, sobre todo en tamaños pequeños.",
                  ]}
                />
              </ItemText>
            </Content2Item>
          </Content2>
          </section>

          <section id="tipografia" className="scroll-mt-[88px]">
          <Content2 title={<Title>Tipografía</Title>}>
            <Content2Item
              first
              media={
                <ImageStack
                  names={["Tipo_1", "Tipo_2"]}
                  alts={["Tipografía DM Sans", "DM Sans aplicada a piezas con datos y opinión"]}
                />
              }
            >
              <ItemText focus="DM Sans: limpia, fácil de leer y con números claros.">
                <Body
                  paragraphs={[
                    "Es una sans serif que se ve bien en pantalla, en impreso y en la mayoría de los dispositivos, cumple a la perfección que todo se lea a la primera.",
                    "Sus cifras son claras, así que un tipo de cambio, un porcentaje o una fecha se entienden de un vistazo, algo esencial para una marca que habla de datos todos los días.",
                    "Usamos pesos ligeros y regulares para las cifras grandes y los titulares, y el bold para resaltar lo importante dentro de un texto.",
                    "Dejamos fuera las serif tipo periódico: no queremos parecer un noticiero.",
                  ]}
                />
              </ItemText>
            </Content2Item>
          </Content2>
          </section>

          <section id="iconos" className="scroll-mt-[88px]">
          <Content2 title={<Title>Iconos</Title>}>
            <Content2Item first image={{ src: img("Iconos"), alt: "Iconos de línea de Pulso" }}>
              <ItemText focus="Iconos de línea, sin relleno: un trazo, una idea.">
                <Body
                  paragraphs={[
                    "Tienen un grosor constante y puntas redondeadas, que acompañan el peso de DM Sans y la forma en que mostramos las gráficas. Vienen de una librería de libre uso, así que cualquiera puede aplicarlos sin diseñarlos desde cero, algo importante porque hoy no hay un equipo de producción.",
                    "Se usan en Navy sobre fondos claros o en blanco sobre Navy, siempre como apoyo del contenido y nunca como ilustración. Evitamos rellenos, texturas y efectos 3D.",
                  ]}
                />
              </ItemText>
            </Content2Item>
          </Content2>
          </section>

          <section id="layout" className="scroll-mt-[88px]">
          <Content2 title={<Title>Layout</Title>}>
            <Content2Item
              first
              media={
                <ImageStack
                  names={["Layout_1", "Layout_2", "Layout_3"]}
                  alts={[
                    "Miniaturas de YouTube de El Pulso de las Divisas",
                    "Reporte diario y portada de análisis",
                    "Pieza de opinión con fotografía",
                  ]}
                />
              }
            >
              <ItemText focus="Los datos y las opiniones son los protagonistas de cada pieza.">
                <Body
                  paragraphs={[
                    "Partimos de una retícula base y, dentro de ella, acomodamos la información según el tipo de contenido.",
                    "Cuando hablamos de datos, la cifra va en grande y en Magma, como en el reporte diario o en las miniaturas con el tipo de cambio.",
                    "Cuando damos una opinión, el titular ocupa el espacio y la postura se lee con fuerza, como en los análisis.",
                    "Los bloques de color con esquinas redondeadas y los recortes laterales retoman las formas del isotipo y le dan a las piezas la actitud que una paleta sobria por sí sola no tiene.",
                    "En todas mantenemos el logo visible y, cuando hay datos, la fuente.",
                  ]}
                />
              </ItemText>
            </Content2Item>
          </Content2>
          </section>

          <section id="social-media" className="scroll-mt-[88px]">
          <Content2 title={<Title>Social media</Title>}>
            <Content2Item first media={<Media image={social("SocialMedia_Intro")} alt="Perfil de Instagram de El Pulso de las Divisas" />}>
              <ItemText focus="Cada formato tiene una función clara: dar el dato, explicarlo o tomar postura.">
                <Body
                  paragraphs={[
                    "En redes es donde más nos ven, y casi siempre desde el celular. Por eso todas las piezas comparten la misma base: logo visible, DM Sans, Navy y Magma, y la cifra o el titular como protagonista.",
                    "Nuestra foto de perfil es el isotipo: buscamos posicionar la marca tanto con quienes ya nos siguen como con quienes apenas nos conocerán, y se reconoce incluso en tamaño mínimo.",
                    "Estos son los formatos que usamos hoy y para qué sirve cada uno.",
                  ]}
                />
              </ItemText>
            </Content2Item>

            <PairRow
              items={[
                {
                  title: "Thumbnails",
                  image: social("SocialMedia_Thumb"),
                  alt: "Miniaturas de video en Navy y Magma",
                  paragraphs: [
                    "Miniaturas para YouTube y Spotify. El titular va a la izquierda, la fotografía a la derecha y el recorte lateral del isotipo une ambas partes.",
                    "La parte clave del titular va en Magma, o en bold en la versión Magma, para que se lea primero incluso en pantalla pequeña. Hay tres fondos: Navy, blanco y Magma; alternarlos evita que el feed se vea repetido.",
                  ],
                },
                {
                  title: "Panorama general",
                  image: social("SocialMedia_Panorama"),
                  alt: "Resumen diario de mercados para WhatsApp",
                  paragraphs: [
                    "El resumen del día en una sola imagen para WhatsApp y stories: tipo de cambio con su variación y tendencia, rango overnight, soportes, pivote, resistencias, divisas, bolsas, commodities, criptomonedas y fechas clave.",
                    "Es la pieza más densa, así que el orden es fijo y la jerarquía hace el trabajo: el USD/MXN en grande, los encabezados en Magma y los datos en Navy. Al final va el link al análisis completo.",
                    "Para producirla ya tenemos una herramienta: basta con pegar el texto que se manda a los usuarios y la imagen se genera sola, sin esfuerzos extra.",
                  ],
                },
              ]}
            />

            <PairRow
              items={[
                {
                  title: "Minutas",
                  image: social("SocialMedia_Minutas"),
                  alt: "Lectura de la minuta de Banxico en una página",
                  paragraphs: [
                    "Lectura de las minutas de Banxico y la Fed en una sola página. Arriba van el titular y el tono de la minuta en una escala de recortes a alzas; después, la votación, la tasa objetivo y cómo se movió el USD/MXN con la publicación.",
                    "Cierra con lo que cambió respecto a la reunión anterior y con las zonas de reacción. Las etiquetas de color marcan si el mensaje es más restrictivo o más flexible, para entender la postura sin leerlo todo.",
                    "La idea es que sea simple de llenar: pegar el archivo de la minuta y generar la imagen automáticamente. Como concentra mucha información, puede evolucionar a un carrusel para redes.",
                  ],
                },
                {
                  title: "Carruseles",
                  image: social("SocialMedia_Carouseles"),
                  alt: "Templates de carrusel: portada, interior y cierre",
                  paragraphs: [
                    "Templates para redes que explican un tema en varios pasos. La portada lleva el título, con la palabra clave en Magma; los interiores tienen espacio para descripción, datos, detalles y gráficas; y el cierre, para un llamado a la acción.",
                    "Las pantallas de ejemplo son layouts, no contenido fijo: la estructura se mantiene y el contenido cambia en cada publicación. Los puntos de paginación y el recorte lateral conectan cada pantalla con la siguiente.",
                  ],
                },
              ]}
            />

            <PairRow
              items={[
                {
                  title: "Covers de opinión",
                  image: social("SocialMedia_CoversOpinion"),
                  alt: "Portadas de opinión con fotografía en duotono",
                  paragraphs: [
                    "Portadas para videos y piezas de opinión de los especialistas. La fotografía va en duotono (Navy, gris o Magma) y sobre ella el titular, casi siempre en forma de pregunta.",
                    "El duotono unifica fotos de distinta calidad y origen, y deja claro que es la voz de Pulso tomando postura. Abajo va la firma: “No sigas el mercado, anticípalo”.",
                  ],
                },
                {
                  title: "Tipo de cambio al día",
                  image: social("SocialMedia_TipoCambio"),
                  alt: "Pieza con el tipo de cambio FIX del día",
                  paragraphs: [
                    "Un solo dato, sin ruido: el tipo de cambio FIX del día en grande, en Magma sobre Navy, y abajo un dato de contexto, como la depreciación acumulada del año.",
                    "Siempre lleva fecha y fuente. Es un abstract que nos funciona muy bien para redes: al no tener tanto detalle se lee al instante, y sirve como llamado a la acción para que los usuarios busquen más información con nosotros.",
                  ],
                },
              ]}
            />

            <PairRow
              items={[
                {
                  title: "Substack",
                  image: social("SocialMedia_Substack"),
                  alt: "Cita destacada de un artículo de Substack",
                  paragraphs: [
                    "Cita destacada de los artículos de Substack. El titular combina Magma para el dato y Navy para el contexto, seguido de un extracto breve y la firma del autor.",
                    "El contenido va dentro de una vela japonesa blanca sobre fondo Magma. No es solo una forma: toda la información viene del mercado y hacer el pulso es dar información de ese mercado; por eso la vela es la referencia que se repite en todo el branding.",
                  ],
                },
                {
                  title: "Precio diario",
                  image: social("SocialMedia_PrecioDiario"),
                  alt: "Precio del USD/MXN con invitación a escuchar el episodio",
                  paragraphs: [
                    "Se publica todos los días para dar a conocer el USD/MXN. El layout pone el precio como protagonista, con su variación al lado, y debajo un bloque fijo para los niveles de referencia y el tema del día.",
                    "Cierra con un solo botón Magma que lleva al episodio. Al repetir la misma estructura a diario, la audiencia sabe dónde buscar el dato, y quien llega por el precio se queda con el análisis.",
                  ],
                },
              ]}
            />

            <PairRow
              items={[
                {
                  title: "Menciones a personas",
                  image: social("SocialMedia_MencionesPersonas"),
                  alt: "Pieza en memoria de una figura del mundo financiero",
                  paragraphs: [
                    "Para reconocer a figuras relevantes del mundo financiero, como homenajes o aniversarios. Fotografía en escala de grises, nombre en Magma, fechas y una cita representativa con su fuente.",
                    "Es un formato sobrio a propósito: el gris y el espacio en blanco le dan el tono respetuoso que pide el tema. Siempre damos crédito a la fotografía.",
                  ],
                },
                {
                  title: "Portadas",
                  image: social("SocialMedia_Portadas"),
                  alt: "Portadas de carrusel para temas especiales",
                  paragraphs: [
                    "Portadas de carrusel para temas especiales fuera del tipo de cambio, como una salida a bolsa. La fotografía ocupa toda la altura dentro de la vela japonesa, porque estamos mandando el pulso del mercado, con el isotipo arriba y la pregunta al centro.",
                    "Elegimos la versión clara o la oscura según la foto, para mantener el contraste del texto. Los puntos de paginación indican que hay más pantallas.",
                  ],
                },
              ]}
            />
          </Content2>
          </section>

          <section id="motions" className="scroll-mt-[88px]">
          <Content2 title={<Title>Motions</Title>}>
            <Content2Item first media={<Media video={motion("Pulso_Iso_Only")} alt="Animación del isotipo de Pulso" />}>
              <ItemText focus="El isotipo nace de una vela japonesa de la que sale el pulso: la información viene directo del mercado.">
                <Body
                  paragraphs={[
                    "La animación arranca con una pequeña línea que se estira hasta formar el cuerpo de la vela japonesa. Luego la cruza la mecha y, al final, de la vela sale el pulso: el círculo se abre y las barras laterales se expanden como ondas.",
                    "Ese pulso es la idea central de la marca: la información nace del mercado y Pulso es el medio que la transmite. El último rebote se siente vivo, como el mercado, pero termina estable, como queremos que se sienta nuestra información.",
                    "Todo pasa en unos tres segundos. Es lo bastante rápido para no hacer esperar a nadie y lo bastante claro para que el logo se entienda en cada paso.",
                  ]}
                />
              </ItemText>
            </Content2Item>

            <PairRow
              items={[
                {
                  title: "Iso",
                  video: motion("Pulso_Iso"),
                  alt: "Animación del isotipo en sus cuatro combinaciones de color",
                  paragraphs: [
                    "Es la misma construcción de la intro en las cuatro combinaciones de color: negro sobre blanco, Magma sobre Navy, Navy sobre Magma y blanco sobre negro.",
                    "Las mostramos juntas como guía: cada una está lista para usarse según lo pida la pieza o el fondo. La regla es cuidar siempre el buen contraste, para que la marca tenga una presencia sólida sin importar el soporte donde comuniquemos.",
                    "El movimiento es el mismo en todas: vela, mecha y pulso aparecen siempre en el mismo orden y con el mismo ritmo. La usamos en aperturas y cierres de video, en stories y como firma al final de una pieza; si el espacio es muy pequeño, es mejor usar el isotipo fijo.",
                  ],
                },
                {
                  title: "Logotipo",
                  video: motion("Pulso_Logos"),
                  alt: "Animación del logotipo de Pulso en sus cuatro combinaciones de color",
                  paragraphs: [
                    "Primero se arma el isotipo y, en cuanto termina de latir, el nombre “Pulso” se desliza desde la derecha hasta quedar junto a él, como si el latido lo empujara a escena.",
                    "El nombre entra con un movimiento suave que frena poco a poco al llegar a su lugar, para que la lectura sea natural: primero el símbolo, luego la palabra.",
                    "Es la versión para presentar la marca en intros de video, pantallas de inicio y cierres donde hay espacio horizontal. Tiene las mismas cuatro combinaciones de color.",
                  ],
                },
              ]}
            />
          </Content2>
          </section>

          <section id="podcast" className="scroll-mt-[88px]">
          <Content2 title={<Title>Podcast</Title>}>
            <Content2Item first media={<Media video={motion("Pulso_Preview_Intro")} alt="Intro del podcast de Pulso" />}>
              <ItemText focus="Hoy el podcast es audio. Estas piezas dejan bases sólidas para dar el salto a contenido multimedia, ya sea en monólogo o con invitados.">
                <Body
                  paragraphs={[
                    "El intro empieza igual que el logo: una línea que se vuelve vela y late. Después, un círculo Magma crece desde el centro y abre la pantalla; los bloques de color se acomodan hasta formar el cuerpo de una vela japonesa en Navy, la misma que usamos en el resto de las piezas, y dentro aparece el logo.",
                    "La vela cambia de forma una vez más, se convierte en una cruz y, mientras se transforma, se escribe la promesa: “Información estratégica para tus inversiones y tesorería”. Al final el Navy llena la pantalla y da paso al contenido.",
                    "Cada transición parte de la anterior, sin cortes, para que el intro se sienta como un solo movimiento continuo de unos once segundos.",
                  ]}
                />
              </ItemText>
            </Content2Item>

            <PairRow
              items={[
                {
                  title: "Spinner",
                  video: motion("Pulso_Spinner"),
                  alt: "Isotipo pulsando en loop",
                  paragraphs: [
                    "El isotipo late: el pulso sale de la vela japonesa, se abre y vuelve a ella una y otra vez. Simboliza cómo la información emana directo del mercado, y nosotros somos el medio que la transmite.",
                    "Es un movimiento corto, de un segundo, pensado para repetirse en loop sin que canse ni se note dónde empieza y dónde termina.",
                    "Como el isotipo está “emanando información”, el loop sirve para dar la sensación de transmisión en vivo, y también como spinner de carga en nuestro sitio web.",
                  ],
                },
                {
                  title: "Cortinilla",
                  video: motion("Pulso_Cortinilla_FechaClave"),
                  alt: "Cortinilla de sección “Fechas clave”",
                  paragraphs: [
                    "Separa los temas dentro de un episodio. Un círculo Navy se abre desde el centro del video y crece hasta cubrir la pantalla; en el camino se transforma en la vela japonesa sobre fondo Magma y el nombre de la sección se escribe letra por letra, en este caso “Fechas clave”.",
                    "Después todo se desvanece y la conversación reaparece detrás, con el título todavía visible por un instante, para que el cambio de tema se sienta como una pausa y no como un corte.",
                    "Dura cuatro segundos. Solo cambia el texto de la sección; la forma, los colores y el ritmo se mantienen para que la audiencia lo reconozca de inmediato.",
                  ],
                },
              ]}
            />

            <PairRow
              items={[
                {
                  title: "Timer",
                  video: motion("Timer_Preview"),
                  alt: "Cuenta regresiva para iniciar contenido",
                  paragraphs: [
                    "Cuenta regresiva para el inicio del contenido. El arte es un zoom al isotipo: al centro está el cuerpo de la vela japonesa y, dentro, cuánto falta para empezar, el tema del análisis, el invitado y la cuenta de redes, con el logo en vertical a un costado.",
                    "Que el texto viva dentro de la vela tiene intención: es como si estuviéramos por entrar en ella para ver la información del mercado.",
                    "Mientras los segundos bajan, el isotipo pulsa en el fondo, como lo hace siempre la marca. El movimiento es continuo y tranquilo: acompaña la espera sin distraer del número.",
                  ],
                },
                {
                  title: "Naming",
                  video: motion("Pulso_Name_tag"),
                  alt: "Identificador con nombre y cargo del especialista",
                  paragraphs: [
                    "Identifica a quien habla. Primero aparece la silueta de una vela japonesa en Magma, tomada del isotipo de la marca, y desde ahí se desliza el nombre, seguido un instante después por su cargo o especialidad.",
                    "La entrada escalonada (vela, nombre y cargo) guía la lectura en orden y se siente ligera sobre la imagen de cámara. Al salir hace el mismo movimiento en reversa.",
                    "Va en la esquina inferior izquierda, con el isotipo en blanco en la esquina superior derecha como marca de agua, y se muestra al inicio de cada intervención durante unos segundos.",
                  ],
                },
              ]}
            />
          </Content2>
          </section>


        </div>
      </div>
    </ContentGrid>
  );
}
