import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostMeta } from "@/lib/blog";
import { additionalTraining, getEducationEntries } from "@/lib/education";
import { getExperienceEntries } from "@/lib/experience";
import { isLocale, locales } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { getProfileHighlights, getServices, getSiteConfig } from "@/lib/site";
import PrintProfile from "./PrintProfile";
import "./profile.css";

type Props = { params: Promise<{ locale: string }> };

const copy = {
  en: {
    eyebrow: "60-second profile",
    title: "Procurement operations and SAP user support",
    experience: "Explore my responsibilities",
    previous: "Previous experience",
    background: "I managed purchasing operations in Spain and Portugal, supported SAP and Coupa users and tracked KPIs in Qlik Sense and Excel. My earlier roles spanned energy, public procurement, banking and technical support.",
    project: "Personal project",
    example: "I used AI to help build a tool that guides the investigation of purchasing issues and records solutions. One metric I track is the share of cases resolved outside SAP Ariba. The aim is to bring it down without slowing resolution.",
    read: "Read the case study",
    focus: "What I work on",
    education: "Education and training",
    print: "Print or save as PDF",
  },
  es: {
    eyebrow: "Perfil en 60 segundos",
    title: "Operaciones de compras y soporte funcional SAP",
    experience: "Ver mis responsabilidades",
    previous: "Experiencia anterior",
    background: "Gestioné las compras de España y Portugal, di soporte a usuarios de SAP y Coupa y analicé indicadores con Qlik Sense y Excel. Antes trabajé en energía, contratación pública, banca y soporte técnico.",
    project: "Proyecto personal",
    example: "Con ayuda de la IA creé una herramienta que guía el diagnóstico de incidencias de compras y permite consultar soluciones anteriores. Mido qué porcentaje de casos se resuelve fuera de SAP Ariba. El objetivo es reducirlo sin alargar los plazos.",
    read: "Leer el caso práctico",
    focus: "Áreas de trabajo",
    education: "Formación e idiomas",
    print: "Imprimir o guardar en PDF",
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
    description: getSiteConfig(locale).description,
    path: "/professional-profile",
    locale,
  });
}

export default async function ProfessionalProfilePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];
  const site = getSiteConfig(locale);
  const entries = getExperienceEntries(locale);
  const current = entries[0];
  const previous = entries.find((entry) => entry.company === "rpc España");
  const project = getAllPostMeta(locale).find((post) => post.slug === "procurement-supplier-support");
  const education = [...getEducationEntries(locale).map((entry) => entry.title), ...additionalTraining[locale]];
  const detailLink = "inline-block text-sm font-semibold text-champagne underline decoration-brand/50 underline-offset-4 hover:text-white";

  return (
    <article lang={locale} className="profile-sheet page-shell py-12 md:py-16">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-xs font-semibold uppercase">{text.eyebrow}</p>
            <h1 className="hero-title mt-3">{site.name}</h1>
            <p className="text-muted mt-2 text-lg">{text.title}</p>
          </div>
          <PrintProfile label={text.print} />
          <a className="hidden print:block" href={site.url + "/" + locale}>{site.url}/{locale} · {site.location}</a>
        </header>

        <section className="section-shell rounded-[2rem] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-3xl">{current.company}</h2>
            <p className="text-muted text-sm">{current.period}</p>
          </div>
          <p className="mt-2 font-semibold text-champagne">{current.role}</p>
          <ul className="text-muted my-5 grid gap-4 text-[0.95rem] leading-6 md:grid-cols-3">
            {getProfileHighlights(locale).map((item) => (
              <li key={item} className="border-l-2 border-brand/60 pl-4">{item}</li>
            ))}
          </ul>
          <Link className={detailLink} href={`/${locale}/experience#current-role`}>{text.experience}</Link>
        </section>

        <div className="grid gap-8 md:grid-cols-2">
          {previous && (
            <section>
              <p className="eyebrow-label text-xs font-semibold uppercase">{text.previous}</p>
              <h2 className="mt-3 text-2xl">{previous.company}</h2>
              <p className="text-muted mt-2 text-sm">{previous.period}</p>
              <p className="text-muted mt-3 leading-7">{text.background}</p>
            </section>
          )}
          {project && (
            <section>
              <p className="eyebrow-label text-xs font-semibold uppercase">{text.project}</p>
              <h2 className="mt-3 text-2xl">{project.featuredProject}</h2>
              <p className="text-muted my-3 leading-7">{text.example}</p>
              <Link className={detailLink} href={`/${locale}/blog/${project.slug}`}>{text.read}</Link>
            </section>
          )}
        </div>

        <div className="grid gap-8 border-t pt-7 md:grid-cols-2">
          <section>
            <h2 className="text-2xl">{text.focus}</h2>
            <ul className="text-muted mt-4 list-disc space-y-2 pl-4 text-sm leading-6 marker:text-brand">
              {getServices(locale).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl">{text.education}</h2>
            <ul className="text-muted mt-4 space-y-2 text-sm leading-6">
              {education.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}

