import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { defaultLocale, type Locale } from "@/lib/i18n";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  featuredImage: string;
  featuredProject?: string;
  featuredImageAlt?: string;
};

export type Post = PostMeta & {
  content: string;
  readingTime: string;
};

function getBlogDirectory(locale: Locale) {
  return path.join(process.cwd(), "src", "content", "blog", locale);
}

function estimateReadingTime(content: string, locale: Locale): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return locale === "es" ? `${minutes} min de lectura` : `${minutes} min read`;
}

function getHeadingIcon(headingText: string): string {
  const text = headingText.toLowerCase();

  if (/(dashboard|kpi|metric|analytics|reporting)/.test(text)) return "📊";
  if (/(process|system|workflow|sap|governance|implementation)/.test(text)) return "⚙️";
  if (/(insight|recommendation|best practice|guideline|tip)/.test(text)) return "💡";
  if (/(takeaway|summary|final recommendation|operational impact|key)/.test(text)) return "📌";
  if (/(why|concept|explanation|understand|importance)/.test(text)) return "🧠";

  return "";
}

function decorateHeadingsAndCallouts(htmlContent: string): string {
  const withIcons = htmlContent.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (match, level, inner) => {
    const plainText = inner.replace(/<[^>]*>/g, "").trim();
    const icon = getHeadingIcon(plainText);
    if (!icon || plainText.startsWith(icon)) return match;
    return `<h${level}>${icon} ${inner}</h${level}>`;
  });

  return withIcons.replace(/<blockquote>\s*<p>\s*\[!(INSIGHT|TIP)\]\s*([\s\S]*?)<\/p>\s*<\/blockquote>/gi, (_match, type, body) => {
    const normalizedType = String(type).toUpperCase();
    const title = normalizedType === "TIP" ? "📌 Tip" : "💡 Insight";
    const content = String(body).trim();
    return `<div class="callout-box"><p class="callout-title">${title}</p><p>${content}</p></div>`;
  });
}

function getPublishedPosts(locale: Locale) {
  const blogDirectory = getBlogDirectory(locale);

  return fs
    .readdirSync(blogDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => readPost(locale, fileName.slice(0, -3)))
    .filter((post) => post !== null);
}

export function getPostSlugs(locale: Locale = defaultLocale): string[] {
  return getPublishedPosts(locale).map((post) => post.slug);
}

function readPost(locale: Locale, slug: string): Post | null {
  if (!slug || /[\\/]/.test(slug)) return null;
  const fullPath = path.join(getBlogDirectory(locale), `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  if (data.draft) return null;

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    tags: data.tags || [],
    category: data.category || (locale === "es" ? "Operaciones y Reporting" : "Operations & Reporting"),
    featuredImage: data.featuredImage || "",
    featuredImageAlt: data.featuredImageAlt,
    featuredProject: data.featuredProject,
    content,
    readingTime: estimateReadingTime(content, locale),
  };
}

async function renderPost(post: Post): Promise<Post> {
  const processed = await remark().use(html).process(post.content);
  return { ...post, content: decorateHeadingsAndCallouts(processed.toString()) };
}

export async function getPostBySlug(localeOrSlug: Locale | string = defaultLocale, slugArg?: string): Promise<Post | null> {
  const locale = slugArg ? (localeOrSlug as Locale) : defaultLocale;
  const post = readPost(locale, slugArg ?? localeOrSlug);
  return post ? renderPost(post) : null;
}

export async function getAllPosts(locale: Locale = defaultLocale): Promise<Post[]> {
  const posts = await Promise.all(getPublishedPosts(locale).map(renderPost));
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPostMeta(locale: Locale = defaultLocale): Array<PostMeta & { readingTime: string }> {
  return getPublishedPosts(locale)
    .map(({ slug, title, description, date, tags, category, featuredImage, featuredImageAlt, featuredProject, readingTime }) => ({
      slug, title, description, date, tags, category, featuredImage, featuredImageAlt, featuredProject, readingTime,
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getRelatedPosts(
  localeOrCurrentSlug: Locale | string,
  currentSlugOrTags: string[] | string,
  tagsOrLimit?: string[] | number,
  limit = 3,
): Promise<PostMeta[]> {
  let locale: Locale = defaultLocale;
  let currentSlug: string;
  let tags: string[];
  let effectiveLimit = limit;

  if (Array.isArray(currentSlugOrTags)) {
    currentSlug = localeOrCurrentSlug as string;
    tags = currentSlugOrTags;
    if (typeof tagsOrLimit === "number") {
      effectiveLimit = tagsOrLimit;
    }
  } else {
    locale = localeOrCurrentSlug as Locale;
    currentSlug = currentSlugOrTags;
    tags = (tagsOrLimit as string[]) ?? [];
  }

  const posts = getAllPostMeta(locale);

  return posts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) => tags.includes(tag)).length;
      return { post, sharedTags };
    })
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, effectiveLimit)
    .map(({ post }) => post);
}

export async function getBlogFilters(locale: Locale = defaultLocale) {
  const posts = getAllPostMeta(locale);
  const tags = new Set<string>();
  const categories = new Set<string>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
    categories.add(post.category);
  });

  return {
    tags: Array.from(tags).sort(),
    categories: Array.from(categories).sort(),
  };
}
