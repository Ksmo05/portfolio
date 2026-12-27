import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";

type BlogCardProps = {
  post: PostMeta & { readingTime?: string };
  locale?: Locale;
  spotlight?: boolean;
};

const labels = {
  en: { read: "Read Article", featured: "Featured project", study: "Read case study" },
  es: { read: "Leer artículo", featured: "Proyecto destacado", study: "Leer el caso práctico" },
};

export default function BlogCard({ post, locale = "en", spotlight = false }: BlogCardProps) {
  const project = post.featuredProject;
  const href = `/${locale}/blog/${post.slug}`;
  if (spotlight && project) {
    return (
      <article className="card-surface col-span-full grid items-center gap-6 rounded-[1.75rem] p-5 md:grid-cols-[1.1fr_1fr] md:gap-9 md:p-8">
        <div>
          <p className="eyebrow-label text-xs font-semibold uppercase">{labels[locale].featured} · {post.category}</p>
          <h2 className="mt-4 text-3xl leading-tight md:text-4xl">{project}</h2>
          <p className="text-muted mt-3 max-w-xl leading-7">{post.description}</p>
          <Link href={href} className="button-primary mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold">
            {labels[locale].study}
          </Link>
        </div>
        {post.featuredImage && (
          <Image
            src={post.featuredImage}
            alt={post.featuredImageAlt ?? post.title}
            width={1672}
            height={941}
            sizes="(min-width: 1280px) 540px, (min-width: 768px) 44vw, 90vw"
            className="order-first h-auto w-full rounded-2xl md:order-last"
          />
        )}
      </article>
    );
  }

  return (
    <article className="card-surface group rounded-[1.75rem] p-6 transition hover:-translate-y-1.5 hover:border-white/18 hover:shadow-[0_34px_90px_-48px_rgba(2,6,23,1)]">
      {post.featuredImage ? (
        <div className="mb-6 overflow-hidden rounded-[1.25rem] border border-white/8">
          <Image
            src={post.featuredImage}
            alt={post.featuredImageAlt ?? post.title}
            width={1200}
            height={675}
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
          />
        </div>
      ) : null}

      <p className="eyebrow-label text-[0.72rem] font-medium uppercase">{post.category}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{post.title}</h3>
      <p className="text-muted mt-4 text-sm leading-6">{post.description}</p>
      <p className="text-muted mt-5 text-sm">
        {new Date(post.date).toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        })}
        {post.readingTime ? ` · ${post.readingTime}` : ""}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={`${post.slug}-${tag}`} className="pill-chip rounded-full px-2.5 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={href}
        className="button-secondary mt-7 inline-flex rounded-full px-4 py-2.5 text-sm font-medium"
      >
        {labels[locale].read}
      </Link>
    </article>
  );
}
