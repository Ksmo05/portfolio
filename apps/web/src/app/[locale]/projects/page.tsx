import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogCard from "@/components/cards/BlogCard";
import ProjectCard from "@/components/cards/ProjectCard";
import SectionHeader from "@/components/sections/SectionHeader";
import { getAllPostMeta } from "@/lib/blog";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string }> };

const copy: Record<Locale, { eyebrow: string; title: string; desc: string }> = {
  en: {
    eyebrow: "Projects",
    title: "Applied Digital Projects",
    desc: "How I use digital tools, data and AI to support procurement, track performance and organise information.",
  },
  es: {
    eyebrow: "Proyectos",
    title: "Proyectos digitales",
    desc: "Cómo utilizo herramientas digitales, datos e IA para dar soporte a Compras, medir resultados y organizar información.",
  },
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({
    title: locale === "es" ? "Proyectos | Carlos San Miguel" : "Projects | Carlos San Miguel",
    description: copy[locale].desc,
    path: "/projects",
    locale,
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];
  const projects = getProjects(locale);
  const featured = getAllPostMeta(locale).find((post) => post.featuredProject);

  return (
    <div className="page-shell space-y-10 py-14 md:py-20">
      <SectionHeader eyebrow={text.eyebrow} title={text.title} description={text.desc} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured && <BlogCard post={featured} locale={locale} spotlight />}
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
    </div>
  );
}

