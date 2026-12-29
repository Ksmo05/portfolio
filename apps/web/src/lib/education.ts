import type { Locale } from "@/lib/i18n";

export type EducationEntry = {
  title: string;
  institutionType: string;
  period: string;
  institution: string;
  logo: string;
  logoAlt: string;
  description: string;
};

const educationByLocale: Record<Locale, EducationEntry[]> = {
  en: [
    {
      title: "Bachelor's Degree in Business Administration",
      institutionType: "University Degree",
      period: "2011 - 2019",
      institution: "Universidad Rey Juan Carlos",
      logo: "/education-logos/urjc.png",
      logoAlt: "Universidad Rey Juan Carlos logo",
      description:
        "Academic foundation in business management, organizational processes, finance, and operational decision-making.",
    },
    {
      title: "Higher Technician in Network Systems Administration (ASIR)",
      institutionType: "Higher Technical Qualification",
      period: "09/2025 - 06/2026",
      institution: "Universidad Europea",
      logo: "/education-logos/universidad-europea.svg",
      logoAlt: "Universidad Europea logo",
      description:
        "Technical training in systems administration, infrastructure fundamentals, and IT support environments.",
    },
    {
      title: "University certificate studies in Cybersecurity, Artificial Intelligence and Big Data",
      institutionType: "University Continuing Studies",
      period: "11/2025 - 04/2026",
      institution: "Universidad Europea",
      logo: "/education-logos/universidad-europea.svg",
      logoAlt: "Universidad Europea logo",
      description:
        "Complementary studies to strengthen analytical and digital capabilities applied to operations contexts.",
    },
  ],
  es: [
    {
      title: "Grado en Administración y Dirección de Empresas",
      institutionType: "Título universitario",
      period: "2011 - 2019",
      institution: "Universidad Rey Juan Carlos",
      logo: "/education-logos/urjc.png",
      logoAlt: "Logotipo Universidad Rey Juan Carlos",
      description:
        "Base académica en gestión empresarial, procesos organizativos, finanzas y toma de decisiones operativas.",
    },
    {
      title: "Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR)",
      institutionType: "Titulación técnica superior",
      period: "09/2025 - 06/2026",
      institution: "Universidad Europea",
      logo: "/education-logos/universidad-europea.svg",
      logoAlt: "Logotipo Universidad Europea",
      description:
        "Formación técnica en administración de sistemas, fundamentos de infraestructura y entornos de soporte TI.",
    },
    {
      title: "Certificado universitario en Ciberseguridad, Inteligencia Artificial y Big Data",
      institutionType: "Formación continua",
      period: "11/2025 - 04/2026",
      institution: "Universidad Europea",
      logo: "/education-logos/universidad-europea.svg",
      logoAlt: "Logotipo Universidad Europea",
      description:
        "Estudios complementarios para reforzar capacidades analíticas y digitales aplicadas a entornos operativos.",
    },
  ],
};

export const additionalTraining: Record<Locale, string[]> = {
  en: [
    "Financial Accounting S/4HANA + BW4/HANA · Experis Academy · Jul - Sep 2025",
    "B2 English in progress · Easy Peasy · Goal: C1",
    "English B2 · Escuela Oficial de Idiomas · Sep 2024 - May 2025",
    "Business Processes in SAP S/4HANA Sourcing and Procurement · Course completion",
    "ExperiencIA: Generative Artificial Intelligence",
    "Integrating generative AI into business strategy",
  ],
  es: [
    "Contabilidad Financiera S/4HANA + BW4/HANA · Experis Academy · Jul - Sep 2025",
    "Inglés B2 en curso · Easy Peasy · Objetivo: C1",
    "Inglés B2 · Escuela Oficial de Idiomas · Sep 2024 - May 2025",
    "Business Processes in SAP S/4HANA Sourcing and Procurement · Curso completado",
    "ExperiencIA: Inteligencia artificial generativa",
    "Integración de la IA generativa en la estrategia empresarial",
  ],
};

export function getEducationEntries(locale: Locale): EducationEntry[] {
  return educationByLocale[locale];
}

// Backward compatibility
export const educationEntries = educationByLocale.en;
