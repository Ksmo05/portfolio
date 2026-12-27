import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/cards/BlogCard";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/blog";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

const copy: Record<Locale, { back: string; related: string; none: string }> = {
  en: { back: "<- Back to Blog", related: "Related Posts", none: "No related posts available yet." },
  es: { back: "<- Volver al blog", related: "Artículos relacionados", none: "No hay artículos relacionados por el momento." },
};

export async function generateStaticParams() {
  return locales.flatMap((locale) => getPostSlugs(locale).map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const post = await getPostBySlug(locale, slug);
  if (!post) return {};

  const metadata = buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    locale,
  });
  return {
    ...metadata,
    keywords: post.tags,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: post.featuredImage
        ? [{ url: post.featuredImage, alt: post.featuredImageAlt ?? post.title }]
        : metadata.openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.featuredImage ? [post.featuredImage] : metadata.twitter?.images,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = await getPostBySlug(locale, slug);
  if (!post) notFound();

  const cards = await getRelatedPosts(locale, post.slug, post.tags, 3);

  const text = copy[locale];

  return (
    <div className="page-shell max-w-4xl space-y-10 py-14 md:py-20">
      <Link href={`/${locale}/blog`} className="eyebrow-label inline-block text-sm font-medium hover:text-white">
        {text.back}
      </Link>

      <article lang={locale} className="section-shell rounded-[2rem] p-5 sm:p-8 md:p-10">
        {post.featuredImage ? (
          <div className="mx-auto mb-8 max-w-3xl overflow-hidden rounded-[1.5rem] border border-white/8">
            <Image
              src={post.featuredImage}
              alt={post.featuredImageAlt ?? post.title}
              width={1600}
              height={900}
              className="h-auto w-full object-cover"
              sizes="(min-width: 900px) 768px, 90vw"
              loading="eager"
            />
          </div>
        ) : null}

        <p className="eyebrow-label text-[0.72rem] font-semibold uppercase">{post.category}</p>
        <h1 className="mt-4 text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">{post.title}</h1>
        <p className="text-muted mt-4 text-sm">
          {new Date(post.date).toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          })}{" "}
          - {post.readingTime}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="pill-chip rounded-full px-3 py-1 text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
        <div
          className="prose prose-lg prose-custom mx-auto mt-8 max-w-3xl leading-relaxed text-white dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      <section>
        <h2 className="text-2xl font-semibold text-white">{text.related}</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.length === 0 ? (
            <p className="text-sm text-slate-300">{text.none}</p>
          ) : (
            cards.map((card) => <BlogCard key={card.slug} post={card} locale={locale} />)
          )}
        </div>
      </section>
    </div>
  );
}
