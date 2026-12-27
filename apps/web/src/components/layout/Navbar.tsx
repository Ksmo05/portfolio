"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLocaleFromPathname, withLocale, type Locale } from "@/lib/i18n";
import { getNavLinks, getSiteConfig } from "@/lib/site";

const labels: Record<Locale, { language: string }> = {
  en: { language: "Language" },
  es: { language: "Idioma" },
};

export default function Navbar() {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const navLinks = getNavLinks(locale);
  const siteConfig = getSiteConfig(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const getSwitchHref = (target: Locale) => withLocale(target, pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-ink">
      <div className="page-shell flex items-center justify-between gap-2 py-3.5">
        <Link href={`/${locale}`} className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <span className="flex items-center justify-center">
            <Image
              src="/logo-csm-brand.png"
              alt=""
              width={60}
              height={60}
              className="h-9 w-9 rounded-full object-contain sm:h-12 sm:w-12"
            />
          </span>
          <span className="whitespace-nowrap text-sm font-semibold leading-[1.03] tracking-[-0.03em] text-white sm:max-w-none sm:text-[1.08rem]">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.025] px-2 py-2 min-[1120px]:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href.replace(/\/$/, "") || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand/15 text-champagne"
                    : "text-slate-300 hover:bg-white/[0.05] hover:text-white focus-visible:bg-white/[0.08] focus-visible:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold shadow-[0_14px_35px_-24px_rgba(15,23,42,0.9)]">
            <span className="sr-only">{labels[locale].language}</span>
            <Link
              href={getSwitchHref("en")}
              className={`rounded-full px-2.5 py-1.5 transition ${locale === "en" ? "bg-brand text-ink" : "text-slate-400 hover:text-white"}`}
            >
              EN
            </Link>
            <Link
              href={getSwitchHref("es")}
              className={`rounded-full px-2.5 py-1.5 transition ${locale === "es" ? "bg-brand text-ink" : "text-slate-400 hover:text-white"}`}
            >
              ES
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="Mobile" className="page-shell flex gap-3 overflow-x-auto pb-4 min-[1120px]:hidden">
        {navLinks.map((link) => {
          const isActive = pathname === link.href.replace(/\/$/, "") || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={`mobile-${link.href}`}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                isActive
                  ? "border-brand/50 bg-brand/15 text-champagne"
                  : "border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
