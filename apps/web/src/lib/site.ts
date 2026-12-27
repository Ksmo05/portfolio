import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export type LocalizedLabel = {
  en: string;
  es: string;
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  position: string;
  location: string;
  linkedin: string;
  keywords: string[];
};

export const portrait = "/carlos-san-miguel.png";
export const currentRole = "Procurement Key User Sr.Advisor EMEA";
export const currentCompany = "Palladium Hotel Group";

const common = {
  name: "Carlos San Miguel",
  url: "https://carlossm.com",
  linkedin: "https://www.linkedin.com/in/carlossanmiguelortega",
};

const siteConfigs: Record<Locale, SiteConfig> = {
  en: {
    ...common,
    title: "Operations & Procurement | SAP, Data & Digital",
    description: `${common.name}, ${currentRole} at ${currentCompany}. Procurement operations, SAP, data analysis, process improvement and practical AI.`,
    position: "Operations & Procurement | Data & Digital | Process Improvement | SAP & Reporting | Practical AI",
    location: "Madrid, Spain",
    keywords: ["Procurement", "Operations", "Procure-to-Pay", "SAP S/4HANA", "SAP Ariba", "reporting", "process improvement", "practical AI"],
  },
  es: {
    ...common,
    title: "Operaciones y compras | SAP, datos y digitalización",
    description: `${common.name}, ${currentRole} en ${currentCompany}. Operaciones de compras, SAP, análisis de datos, mejora de procesos e IA práctica.`,
    position: "Operaciones y compras | Datos y digitalización | Mejora de procesos | SAP y reporting | IA práctica",
    location: "Madrid, España",
    keywords: ["Compras", "Operaciones", "Procure-to-Pay", "SAP S/4HANA", "SAP Ariba", "reporting", "mejora de procesos", "IA práctica"],
  },
};

const navLinks: Array<{ href: string; label: LocalizedLabel }> = [
  { href: "/", label: { en: "Home", es: "Inicio" } },
  { href: "/experience", label: { en: "Experience", es: "Experiencia" } },
  { href: "/projects", label: { en: "Projects", es: "Proyectos" } },
  { href: "/education", label: { en: "Education", es: "Formación" } },
  { href: "/professional-profile", label: { en: "Professional Profile", es: "Perfil Profesional" } },
  { href: "/blog", label: { en: "Blog", es: "Blog" } },
];

export const toolStack = ["SAP S/4HANA", "SAP Ariba", "SAP MM", "Coupa", "Qlik Sense", "Microsoft Excel", "Salesforce"];

const coreSkillsByLocale: Record<Locale, string[]> = {
  en: ["Operations", "Procurement", "Procure-to-Pay", "Issue management", "Process improvement", "Data analysis", "KPI dashboards", "Practical AI", ...toolStack],
  es: ["Operaciones", "Compras", "Procure-to-Pay", "Gestión de incidencias", "Mejora de procesos", "Análisis de datos", "Cuadros de mando", "IA práctica", ...toolStack],
};

const profileHighlightsByLocale: Record<Locale, string[]> = {
  en: [
    "Functional support for EMEA procurement teams and SAP users in hospitality.",
    "Purchasing operations in Spain and Portugal, including supplier governance, audits and ICS controls.",
    "Experience in energy, public procurement, banking and technical support.",
  ],
  es: [
    "Soporte funcional a equipos de Compras y usuarios de SAP en el sector hotelero en EMEA.",
    "Operaciones de compras en España y Portugal, gestión de proveedores, auditorías y controles ICS.",
    "Experiencia en energía, contratación pública, banca y soporte técnico.",
  ],
};

const servicesByLocale: Record<Locale, string[]> = {
  en: ["Procure-to-Pay and approvals", "SAP S/4HANA and Ariba user support", "Incident analysis and process improvement", "Supplier coordination and compliance", "KPI reporting with Excel and Qlik Sense", "Digital tools and practical AI"],
  es: ["Ciclo de compra a pago y aprobaciones", "Soporte a usuarios de SAP S/4HANA y Ariba", "Análisis de incidencias y mejora de procesos", "Proveedores y cumplimiento de procedimientos", "Indicadores e informes con Excel y Qlik Sense", "Herramientas digitales e IA práctica"],
};

const shortBioByLocale: Record<Locale, string> = {
  en: "I help purchasing and finance teams resolve issues in SAP, from requisitions to invoices. I use data to spot recurring problems and explore practical ways to simplify work with digital tools and AI.",
  es: "Ayudo a los equipos de Compras y Finanzas a resolver incidencias en SAP, desde la solicitud hasta la factura. Analizo los datos para detectar problemas recurrentes y exploro cómo simplificar el trabajo con herramientas digitales e IA.",
};

export function getLocale(value: string | undefined): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}

export function getSiteConfig(locale: Locale): SiteConfig {
  return siteConfigs[locale];
}

export function getNavLinks(locale: Locale) {
  return navLinks.map((item) => ({ href: `/${locale}${item.href}`, label: item.label[locale] }));
}

export function getCoreSkills(locale: Locale) {
  return coreSkillsByLocale[locale];
}

export function getProfileHighlights(locale: Locale) {
  return profileHighlightsByLocale[locale];
}

export function getServices(locale: Locale) {
  return servicesByLocale[locale];
}

export function getShortBio(locale: Locale) {
  return shortBioByLocale[locale];
}

export function t(locale: Locale, text: LocalizedLabel) {
  return text[locale];
}

export const siteConfig = siteConfigs.en;
export const navLinksLegacy = navLinks.map((item) => ({ href: item.href, label: item.label.en }));
export const coreSkills = coreSkillsByLocale.en;
export const profileHighlights = profileHighlightsByLocale.en;
export const services = servicesByLocale.en;
export const shortBio = shortBioByLocale.en;

