import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/cards/BlogCard";
import ExperienceSnapshotCard from "@/components/cards/ExperienceSnapshotCard";
import ProjectCard from "@/components/cards/ProjectCard";
import SectionHeader from "@/components/sections/SectionHeader";
import { getAllPostMeta } from "@/lib/blog";
import { getEducationEntries } from "@/lib/education";
import { getExperienceSnapshot } from "@/lib/experience";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
import { currentCompany, currentRole, getShortBio, getSiteConfig, portrait } from "@/lib/site";
import { tools } from "@/lib/tools";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const copy: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    experienceTitle: string;
    experienceDesc: string;
    capabilitiesTitle: string;
    capabilitiesDesc: string;
    projectsTitle: string;
    projectsDesc: string;
    educationTitle: string;
    educationDesc: string;
    blogTitle: string;
    blogDesc: string;
    thinkingTitle: string;
    thinkingDesc: string;
    thinkingCards: Array<{ icon: string; title: string; body: string }>;
    toolsTitle: string;
    toolsDesc: string;
    viewExperience: string;
    profileButton: string;
    capabilities: string[];
  }
> = {
  en: {
    heroTitle: "Operations & procurement. Better processes through data.",
    heroSubtitle: `${currentRole} at ${currentCompany}`,
    experienceTitle: "Professional Experience Snapshot",
    experienceDesc: "From public procurement to purchasing operations and functional SAP support across EMEA.",
    capabilitiesTitle: "From purchase requests to payment",
    capabilitiesDesc: "I connect day-to-day operations with process analysis and user support.",
    projectsTitle: "Applied Digital Projects",
    projectsDesc: "Selected initiatives that show how I use digital tools, structured information and practical AI to support communication and efficiency.",
    educationTitle: "Academic Background",
    educationDesc: "Education that supports a business-oriented view of operations, data and digital tools.",
    blogTitle: "Latest Insights",
    blogDesc: "Articles on dashboards, documentation, operations and practical uses of digital tools in business contexts.",
    thinkingTitle: "Current Areas of Interest",
    thinkingDesc: "Topics that connect my professional experience with practical digital improvement.",
    thinkingCards: [
      {
        icon: "OPS",
        title: "Operations and business processes",
        body: "I am interested in how clearer processes, better coordination and structured follow-up improve day-to-day execution.",
      },
      {
        icon: "DATA",
        title: "Data analysis and dashboards",
        body: "Dashboards, reporting and KPI tracking help make information easier to read and more useful for operational decisions.",
      },
      {
        icon: "TOOLS",
        title: "Digital tools and productivity",
        body: "I explore digital tools that help organize information, improve productivity and support smoother workflows.",
      },
      {
        icon: "AI",
        title: "Practical uses of AI",
        body: "My interest in AI is practical: better writing support, information organization and more efficient workflows in everyday work.",
      },
    ],
    toolsTitle: "Tools and platforms",
    toolsDesc: "I support SAP S/4HANA and Ariba users. My previous roles also involved Coupa, reporting in Excel and Qlik Sense, and case tracking in Salesforce.",
    viewExperience: "View Experience",
    profileButton: "Professional Profile",
    capabilities: ["Procure-to-Pay", "SAP S/4HANA & Ariba", "KPI reporting", "Process improvement", "Digital tools & AI"],
  },
  es: {
    heroTitle: "Operaciones y compras. Mejores procesos con datos.",
    heroSubtitle: `${currentRole} en ${currentCompany}`,
    experienceTitle: "Experiencia profesional",
    experienceDesc: "De la contratación pública a las operaciones de compras y el soporte funcional de SAP en EMEA.",
    capabilitiesTitle: "De la solicitud al pago",
    capabilitiesDesc: "Combino la operativa diaria con el análisis de procesos y el soporte a usuarios.",
    projectsTitle: "Proyectos digitales",
    projectsDesc: "Ejemplos de cómo organizo información, preparo informes y aplico la IA a tareas concretas.",
    educationTitle: "Formación académica",
    educationDesc: "Administración de empresas, sistemas y tecnologías digitales.",
    blogTitle: "Últimos artículos",
    blogDesc: "Casos prácticos sobre informes, documentación y soporte a usuarios.",
    thinkingTitle: "Áreas de interés",
    thinkingDesc: "Preguntas que surgen al trabajar con procesos y personas.",
    thinkingCards: [
      {
        icon: "OPS",
        title: "Operaciones y procesos de negocio",
        body: "¿Qué parte de un proceso se puede simplificar sin perder trazabilidad?",
      },
      {
        icon: "DATA",
        title: "Análisis de datos y cuadros de mando",
        body: "¿Qué indicadores permiten detectar a tiempo una incidencia que se repite?",
      },
      {
        icon: "TOOLS",
        title: "Herramientas digitales y productividad",
        body: "¿Cómo hacer que el equipo encuentre la información que necesita sin duplicar registros?",
      },
      {
        icon: "AI",
        title: "Usos prácticos de la IA",
        body: "¿Qué tareas de redacción y clasificación puede agilizar la IA con revisión humana?",
      },
    ],
    toolsTitle: "Herramientas y plataformas",
    toolsDesc: "Doy soporte a usuarios de SAP S/4HANA y Ariba. También he trabajado con Coupa, Excel y Qlik Sense para compras e informes y con Salesforce para gestionar incidencias.",
    viewExperience: "Ver Experiencia",
    profileButton: "Perfil Profesional",
    capabilities: ["Ciclo de compras P2P", "SAP S/4HANA y Ariba", "Indicadores e informes", "Mejora de procesos", "Herramientas digitales e IA"],
  },
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const site = getSiteConfig(locale);
  return buildMetadata({
    title: site.title,
    description: site.description,
    path: "/",
    locale,
  });
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];
  const site = getSiteConfig(locale);
  const articles = getAllPostMeta(locale);
  const featured = articles.find((post) => post.featuredProject);
  const posts = articles.filter((post) => post !== featured).slice(0, 3);
  const projects = getProjects(locale).slice(0, 3);
  const experience = getExperienceSnapshot(locale);
  const education = getEducationEntries(locale);

  return (
    <div className="page-shell space-y-0 py-5">
      <section className="grid items-center gap-10 py-8 md:gap-14 md:py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="animate-fade-up">
          <p className="eyebrow-label text-[0.72rem] font-semibold uppercase">{site.name} {" | "} {site.location}</p>
          <h1 className="hero-title mt-5 max-w-4xl">{text.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-champagne md:text-xl">{text.heroSubtitle}</p>
          <p className="text-muted mt-5 max-w-2xl text-base leading-7">{getShortBio(locale)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/experience`} className="button-primary rounded-full px-5 py-3 text-sm font-semibold">{text.viewExperience}</Link>
            <Link href={`/${locale}/professional-profile`} className="button-secondary rounded-full px-5 py-3 text-sm font-semibold">{text.profileButton}</Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="portrait-frame mx-auto w-fit rounded-full">
            <div className="h-56 w-56 overflow-hidden rounded-full border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:h-64 md:w-64">
              <Image src={portrait} alt={locale === "es" ? "Retrato de Carlos San Miguel Ortega" : "Portrait of Carlos San Miguel Ortega"} sizes="(min-width: 768px) 256px, 224px" width={320} height={320} className="h-full w-full object-cover" priority />
            </div>
          </div>
          <div className="section-shell rounded-[1.5rem] p-5 md:p-6">
            <p className="eyebrow-label text-[0.72rem] font-semibold uppercase">{text.toolsTitle}</p>
            <p className="text-muted mt-4 text-sm leading-6">{text.toolsDesc}</p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {tools.map((tool) => (
                <div key={tool.slug} className="min-w-0 text-center">
                  <div className="flex h-14 items-center justify-center rounded-xl bg-white/5">
                    <Image src={tool.logo} alt={`${tool.name} logo`} width={48} height={48} className="h-10 w-10 object-contain" />
                  </div>
                  <span className="mt-2 block text-xs font-medium text-slate-200 [overflow-wrap:anywhere]">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <SectionHeader eyebrow={locale === "es" ? "Experiencia" : "Experience"} title={text.experienceTitle} description={text.experienceDesc} />
        <div className="grid gap-6 md:grid-cols-2">
          {experience.map((item) => (
            <ExperienceSnapshotCard key={item.company} company={item.company} logo={item.logo} logoAlt={item.logoAlt} description={item.description} />
          ))}
        </div>
      </section>

      <section className="section-shell-muted rounded-[2rem] px-6 py-20 md:px-8">
        <SectionHeader eyebrow={locale === "es" ? "Áreas clave" : "Key Areas"} title={text.capabilitiesTitle} description={text.capabilitiesDesc} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {text.capabilities.map((capability) => (
            <article key={capability} className="card-surface-soft rounded-[1.35rem] p-5 text-sm font-medium text-slate-200">{capability}</article>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-24">
        <SectionHeader eyebrow={locale === "es" ? "Proyectos" : "Projects"} title={text.projectsTitle} description={text.projectsDesc} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured && <BlogCard post={featured} locale={locale} spotlight />}
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      </section>

      <section className="section-shell-muted rounded-[2rem] px-6 py-20 md:px-8">
        <SectionHeader eyebrow={locale === "es" ? "Formacion" : "Education"} title={text.educationTitle} description={text.educationDesc} />
        <div className="grid gap-6 md:grid-cols-3">
          {education.map((entry) => (
            <article key={entry.title} className="card-surface-soft rounded-[1.6rem] p-6">
              <div className="flex h-16 items-center justify-center rounded-[1rem] border border-white/8 bg-white p-3 shadow-sm">
                <Image src={entry.logo} alt={entry.logoAlt} width={180} height={36} className="max-h-full max-w-full object-contain" />
              </div>
              <p className="eyebrow-label mt-4 text-[0.72rem] font-semibold uppercase">{entry.institutionType}</p>
              <p className="mt-2 text-sm font-medium text-slate-300">{entry.institution}</p>
              <h3 className="mt-3 text-lg font-semibold text-white">{entry.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-24">
        <SectionHeader eyebrow={text.thinkingTitle} title={text.thinkingTitle} description={text.thinkingDesc} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {text.thinkingCards.map((card) => (
            <article key={card.title} className="card-surface-soft rounded-[1.6rem] p-6">
              <p className="text-xl text-slate-300">{card.icon}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{card.title}</h3>
              <p className="text-muted mt-3 text-sm leading-6">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-28">
        <SectionHeader eyebrow="Blog" title={text.blogTitle} description={text.blogDesc} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
