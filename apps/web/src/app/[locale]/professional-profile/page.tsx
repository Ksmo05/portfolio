import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionHeader from "@/components/sections/SectionHeader";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

import { currentCompany, currentRole, getProfileHighlights, getServices, getShortBio, getSiteConfig } from "@/lib/site";
import { additionalTraining, getEducationEntries } from "@/lib/education";

type Props = { params: Promise<{ locale: string }> };

const copy: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    desc: string;
    statementTitle: string;
    statement: string;
    statement2: string;
    focusTitle: string;
    focus: string[];
    contextTitle: string;
    context: string[];
    educationTitle: string;
    education: string[];
    closingTitle: string;
    closing: string;
  }
> = {
  en: {
    eyebrow: "Professional profile",
    title: "Operations, procurement and process improvement",
    desc: getSiteConfig("en").position,
    statementTitle: "About me",
    statement: `I work as ${currentRole} at ${currentCompany}. ${getShortBio("en")}`,
    statement2: "Previously, I managed purchasing operations for Spain and Portugal at rpc España, working with SAP, Coupa, Qlik Sense and Excel.",
    focusTitle: "What I work on",
    focus: getServices("en"),
    contextTitle: "Experience across industries",
    context: getProfileHighlights("en"),
    educationTitle: "Education and training",
    education: [...getEducationEntries("en").map((entry) => entry.title), ...additionalTraining.en],
    closingTitle: "How I use technology",
    closing: "I start with a business problem. I use AI to help build and integrate tools, organise information and test ideas against the needs of the people doing the work.",
  },
  es: {
    eyebrow: "Perfil profesional",
    title: "Operaciones, compras y mejora de procesos",
    desc: getSiteConfig("es").position,
    statementTitle: "Sobre mí",
    statement: `Trabajo como ${currentRole} en ${currentCompany}. ${getShortBio("es")}`,
    statement2: "Antes gestioné las operaciones de compras para España y Portugal en rpc España, donde trabajé con SAP, Coupa, Qlik Sense y Excel.",
    focusTitle: "Áreas de trabajo",
    focus: getServices("es"),
    contextTitle: "Experiencia en distintos sectores",
    context: getProfileHighlights("es"),
    educationTitle: "Formación e idiomas",
    education: [...getEducationEntries("es").map((entry) => entry.title), ...additionalTraining.es],
    closingTitle: "Cómo utilizo la tecnología",
    closing: "Parto de un problema de negocio. Me apoyo en la IA para construir e integrar herramientas, organizar información y comprobar si la solución ayuda a quienes la utilizan.",
  },
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({
    title: locale === "es" ? "Perfil Profesional | Carlos San Miguel" : "Professional Profile | Carlos San Miguel",
    description: copy[locale].desc,
    path: "/professional-profile",
    locale,
  });
}

export default async function ProfessionalProfilePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];

  return (
    <div className="page-shell max-w-5xl space-y-12 py-14 md:py-20">
      <SectionHeader eyebrow={text.eyebrow} title={text.title} description={text.desc} />

      <section className="section-shell rounded-[2rem] p-7 md:p-8">
        <h2 className="text-2xl font-semibold text-white">{text.statementTitle}</h2>
        <p className="text-muted mt-4 leading-7">{text.statement}</p>
        <p className="text-muted mt-3 leading-7">{text.statement2}</p>
      </section>

      <section className="section-shell rounded-[2rem] p-7 md:p-8">
        <h2 className="text-2xl font-semibold text-white">{text.focusTitle}</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
          {text.focus.map((item) => (
            <li key={item} className="card-surface-soft rounded-[1.2rem] px-4 py-3">{item}</li>
          ))}
        </ul>
      </section>

      <section className="section-shell rounded-[2rem] p-7 md:p-8">
        <h2 className="text-2xl font-semibold text-white">{text.contextTitle}</h2>
        <ul className="text-muted mt-4 space-y-2 leading-7">
          {text.context.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section-shell rounded-[2rem] p-7 md:p-8">
        <h2 className="text-2xl font-semibold text-white">{text.educationTitle}</h2>
        <ul className="text-muted mt-4 space-y-2 leading-7">
          {text.education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section-shell-muted rounded-[2rem] p-7 md:p-8">
        <h2 className="text-xl font-semibold text-white">{text.closingTitle}</h2>
        <p className="text-muted mt-3 text-sm leading-7">{text.closing}</p>
      </section>
    </div>
  );
}

