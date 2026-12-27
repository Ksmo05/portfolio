import type { MetadataRoute } from "next";
import { getPostSlugs } from "@/lib/blog";
import { locales } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { getNavLinks, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const paths = [
      ...getNavLinks(locale).map(({ href }) => href.replace(/\/$/, "")),
      ...getProjects(locale).map(({ slug }) => `/${locale}/projects/${slug}`),
      ...getPostSlugs(locale).map((slug) => `/${locale}/blog/${slug}`),
    ];
    return paths.map((path) => ({ url: siteConfig.url + path }));
  });
}
