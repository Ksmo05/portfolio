import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  const url = request.nextUrl.clone();
  const locale = first && isLocale(first) ? first : defaultLocale;
  const route = first && isLocale(first) ? segments.slice(1).join("/") : segments.join("/");
  if (route === "about") {
    url.pathname = `/${locale}/professional-profile`;
    return NextResponse.redirect(url);
  }

  if (first && isLocale(first)) {
    return NextResponse.next();
  }

  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
