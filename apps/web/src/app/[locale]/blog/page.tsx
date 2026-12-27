import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogFilter from "@/components/blog/BlogFilter";
import SectionHeader from "@/components/sections/SectionHeader";
import { getAllPostMeta, getBlogFilters } from "@/lib/blog";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

const copy: Record<Locale, { title: string; desc: string; eyebrow: string; pageTitle: string }> = {
  en: {
    pageTitle: "Blog",
    eyebrow: "Knowledge Hub",
    title: "Procurement, operations and reporting",
    desc: "Case studies on user support, process improvement and using data to guide decisions.",
  },
  es: {
    pageTitle: "Blog",
    eyebrow: "Blog",
    title: "Compras, operaciones y análisis de datos",
    desc: "Casos prácticos sobre soporte a usuarios, mejora de procesos y uso de datos para tomar decisiones.",
  },
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return buildMetadata({
    title: copy[locale].pageTitle,
    description: copy[locale].desc,
    path: "/blog",
    locale,
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const posts = getAllPostMeta(locale);
  const { tags, categories } = await getBlogFilters(locale);
  const text = copy[locale];

  return (
    <div className="page-shell py-14 md:py-20">
      <SectionHeader eyebrow={text.eyebrow} title={text.title} description={text.desc} />
      <BlogFilter posts={posts} tags={tags} categories={categories} locale={locale} />
    </div>
  );
}
