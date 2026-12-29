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
    description: `${common.name}, ${currentRole} at ${currentCompany}. SAP S/4HANA, SAP Ariba, supplier support and data analysis.`,
    position: "Operations & Procurement | Data & Digital | Process Improvement | SAP & Reporting | Practical AI",
    location: "Madrid, Spain",
    keywords: ["Procurement", "Operations", "Procure-to-Pay", "SAP S/4HANA", "SAP Ariba", "reporting", "process improvement", "practical AI"],
  },
  es: {
    ...common,
    title: "Operaciones y compras | SAP, datos y digitalización",
    description: `${common.name}, ${currentRole} en ${currentCompany}. Compras, SAP S/4HANA, SAP Ariba, proveedores y análisis de datos.`,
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
    "I help hotel teams and buyers resolve purchasing issues in SAP S/4HANA and SAP Ariba.",
    "The role covers supplier onboarding in Europe, from qualification to checking invoice and payment status.",
    "It also involves prioritising tickets, following up with IT until resolution and turning recurring questions into user guides.",
  ],
  es: [
    "Ayudo a los equipos de los hoteles y de Compras a resolver incidencias en SAP S/4HANA y SAP Ariba.",
    "El puesto abarca la incorporación de proveedores en Europa y el seguimiento desde la homologación hasta el estado de las facturas y los pagos.",
    "También incluye priorizar solicitudes, seguir los casos derivados a IT hasta su resolución y convertir las dudas frecuentes en guías para usuarios.",
  ],
};

const servicesByLocale: Record<Locale, string[]> = {
  en: ["Procure-to-Pay and approvals in SAP MM", "Supplier onboarding and support", "Incident tracking and escalation to IT", "User training and documentation", "KPI reporting with Excel and Qlik Sense", "Digital tools and practical AI"],
  es: ["Ciclo de compra a pago y aprobaciones en SAP MM", "Incorporación y soporte a proveedores", "Seguimiento de incidencias y coordinación con IT", "Formación y guías para usuarios", "Indicadores e informes con Excel y Qlik Sense", "Herramientas digitales e IA práctica"],
};

const shortBioByLocale: Record<Locale, string> = {
  en: "I help hotel teams, buyers and suppliers resolve issues in SAP, from purchase requests to invoices. I use data to spot recurring problems and explore how digital tools and AI can help prevent them.",
  es: "Ayudo a los equipos de los hoteles, a Compras y a proveedores a resolver incidencias en SAP, desde la solicitud hasta la factura. Analizo qué problemas se repiten y exploro cómo prevenirlos con herramientas digitales e IA.",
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

