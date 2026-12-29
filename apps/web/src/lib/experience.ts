import type { Locale } from "@/lib/i18n";
import { currentCompany, currentRole } from "@/lib/site";

type LocalizedString = Record<Locale, string>;
type LocalizedStringArray = Record<Locale, string[]>;

type ExperienceEntryLocalized = {
  company: LocalizedString;
  role: LocalizedString;
  period: LocalizedString;
  logo: string;
  logoAlt: LocalizedString;
  summary: LocalizedString;
  responsibilities: LocalizedStringArray;
};

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  logo: string;
  logoAlt: string;
  summary: string;
  responsibilities: string[];
};

export type SnapshotEntry = Pick<ExperienceEntry, "company" | "logo" | "logoAlt"> & {
  description: string;
};

const entries: ExperienceEntryLocalized[] = [
  {
    company: { en: currentCompany, es: currentCompany },
    role: { en: currentRole, es: currentRole },
    period: { en: "Sep 2026 - Present", es: "Sep 2026 - Actualidad" },
    logo: "/company-logos/palladium-hotel-group.png",
    logoAlt: { en: "Palladium Hotel Group logo", es: "Logotipo de Palladium Hotel Group" },
    summary: {
      en: "Based in Pozuelo de Alarcón, Madrid, I help hotel teams, buyers and suppliers resolve purchasing issues in SAP S/4HANA and SAP Ariba.",
      es: "Desde Pozuelo de Alarcón, Madrid, doy soporte a los equipos de los hoteles, a Compras y a proveedores para resolver incidencias en SAP S/4HANA y SAP Ariba.",
    },
    responsibilities: {
      en: [
        "Review requests, prioritise tickets and track each case through to resolution, including those escalated to IT.",
        "Follow the Procure-to-Pay (P2P) cycle in SAP MM, from requisitions and orders to goods receipts and invoices. Check approvals with Purchasing and Finance across legal entities.",
        "Support supplier onboarding in Europe and follow up on qualification, invoices and payment status. Assist the Master Data Advisor.",
        "Help users learn purchasing procedures, answer questions about access and request status, and document common solutions in guides and FAQs.",
        "Identify recurring issues and bring them to process improvement projects as a procurement key user.",
      ],
      es: [
        "Clasificar y priorizar las solicitudes y seguir cada incidencia hasta su resolución, también cuando hay que derivarla a IT.",
        "Seguir el ciclo de compra a pago (P2P) en SAP MM, desde la solicitud y el pedido hasta la recepción y la factura. Revisar las aprobaciones con Compras y Finanzas de distintas sociedades.",
        "Apoyar la incorporación de proveedores en Europa y seguir su homologación, facturación y estado de pagos. Dar apoyo al responsable de datos maestros.",
        "Acompañar a los usuarios en su formación, resolver dudas sobre accesos y solicitudes y documentar soluciones en guías y preguntas frecuentes.",
        "Identificar incidencias recurrentes y trasladarlas a proyectos de mejora de procesos como usuario clave de Compras.",
      ],
    },
  },
  {
    company: { en: "rpc España", es: "rpc España" },
    role: { en: "Purchasing & Procurement Operations Consultant", es: "Purchasing & Procurement Operations Consultant" },
    period: { en: "Nov 2025 - Sep 2026", es: "Nov 2025 - Sep 2026" },
    logo: "/company-logos/rpc.svg",
    logoAlt: { en: "RPC logo", es: "Logotipo de rpc" },
    summary: {
      en: "I managed Purchasing IB operations for Spain and Portugal in an automotive business environment linked to BMW.",
      es: "Gestioné de forma autónoma las operaciones de Purchasing IB para España y Portugal en un entorno de automoción vinculado a BMW.",
    },
    responsibilities: {
      en: [
        "Tracked KPIs and prepared operational reports with Qlik Sense and Excel.",
        "Supported supplier governance, audits, ICS controls and procurement compliance.",
        "Helped buyers, suppliers and business units work with SAP and Coupa.",
        "Coordinated issue resolution and improvements to purchasing workflows.",
      ],
      es: [
        "Preparé informes y analicé indicadores con Qlik Sense y Excel.",
        "Colaboré en la gestión de proveedores, auditorías, controles ICS y cumplimiento de los procedimientos de compras.",
        "Di soporte operativo en SAP y Coupa a compradores, proveedores y unidades de negocio.",
        "Coordiné la resolución de incidencias y la mejora de los flujos de compras.",
      ],
    },
  },
  {
    company: { en: "Endesa", es: "Endesa" },
    role: { en: "Back Office Administrator, Solar Projects", es: "Administrativo de back office, proyectos fotovoltaicos" },
    period: { en: "Mar 2025 - Oct 2025", es: "Mar 2025 - Oct 2025" },
    logo: "/company-logos/endesa.svg",
    logoAlt: { en: "Endesa logo", es: "Logotipo Endesa" },
    summary: {
      en: "Back-office operations support focused on documentation, validation and coordination in solar financing workflows.",
      es: "Validación de expedientes de financiación solar y coordinación con equipos técnicos y puntos de instalación.",
    },
    responsibilities: {
      en: [
        "Review and manage documentation required for solar financing processes.",
        "Support customer validation steps and structured back-office checks.",
        "Coordinate follow-up between teams involved in each case.",
        "Use Salesforce to register incidents, updates and process status.",
      ],
      es: [
        "Revisar y gestionar la documentación necesaria para procesos de financiación solar.",
        "Dar soporte a pasos de validación de clientes y controles estructurados de back office.",
        "Coordinar el seguimiento entre los equipos implicados en cada caso.",
        "Utilizar Salesforce para registrar incidencias, actualizaciones y estado del proceso.",
      ],
    },
  },
  {
    company: { en: "Ayuntamiento de Madrid", es: "Ayuntamiento de Madrid" },
    role: { en: "Public Procurement Administrator", es: "Administrativo de contratación pública" },
    period: { en: "Jan 2022 - Jan 2025", es: "Ene 2022 - Ene 2025" },
    logo: "/company-logos/madrid-city-council.svg",
    logoAlt: { en: "Ayuntamiento de Madrid logo", es: "Logotipo Ayuntamiento de Madrid" },
    summary: {
      en: "Administrative support in public procurement, with a focus on documentation control, coordination and process follow-up.",
      es: "Gestión de compras centralizadas, revisión de documentación jurídica y seguimiento y liquidación de contratos públicos.",
    },
    responsibilities: {
      en: [
        "Support administrative tasks linked to public procurement procedures.",
        "Review and manage contract and tender documentation.",
        "Work with procurement platforms and required process records.",
        "Coordinate documentation and follow-up across administrative steps.",
      ],
      es: [
        "Dar soporte a tareas administrativas vinculadas a procedimientos de contratación pública.",
        "Revisar y gestionar documentación contractual y de licitaciones.",
        "Trabajar con plataformas de contratación y registros requeridos del proceso.",
        "Coordinar documentación y seguimiento entre las distintas fases administrativas.",
      ],
    },
  },
  {
    company: { en: "Openbank", es: "Openbank" },
    role: { en: "Banking Customer Support", es: "Soporte al Cliente Bancario" },
    period: { en: "Jul 2021 - Jan 2022", es: "Jul 2021 - Ene 2022" },
    logo: "/company-logos/openbank-icon.png",
    logoAlt: { en: "Openbank logo", es: "Logotipo Openbank" },
    summary: {
      en: "Operational banking support focused on customer service, issue handling and regulated process execution.",
      es: "Atención al cliente, resolución de incidencias bancarias y prevención del fraude.",
    },
    responsibilities: {
      en: [
        "Assist customers with queries related to banking products and processes.",
        "Manage operational tasks linked to fraud alerts and KYC checks.",
        "Support regulated banking workflows with attention to accuracy and response times.",
      ],
      es: [
        "Atender consultas de clientes relacionadas con productos y procesos bancarios.",
        "Gestionar tareas operativas vinculadas a alertas de fraude y controles KYC.",
        "Dar soporte a workflows bancarios regulados con atención a la precisión y los tiempos de respuesta.",
      ],
    },
  },
  {
    company: { en: "Movistar Prosegur Alarmas", es: "Movistar Prosegur Alarmas" },
    role: { en: "Remote technical support", es: "Servicio técnico remoto" },
    period: { en: "Aug 2019 - Oct 2020", es: "Ago 2019 - Oct 2020" },
    logo: "/company-logos/movistar-prosegur-alarmas-official.png",
    logoAlt: { en: "Movistar Prosegur Alarmas logo", es: "Logotipo Movistar Prosegur Alarmas" },
    summary: {
      en: "Technical support operations role combining incident handling, service coordination and field visit scheduling.",
      es: "Resolución remota de incidencias de alarmas, cámaras, videograbadores y aplicaciones móviles.",
    },
    responsibilities: {
      en: [
        "Support day-to-day technical operations related to alarm service incidents.",
        "Help resolve customer issues and coordinate the appropriate response.",
        "Organize appointments and follow-up for technician visits.",
      ],
      es: [
        "Dar soporte a la operativa diaria relacionada con incidencias del servicio de alarmas.",
        "Ayudar a resolver incidencias de clientes y coordinar la respuesta adecuada.",
        "Organizar citas y seguimiento para visitas de técnicos.",
      ],
    },
  },
  {
    company: { en: "Yoigo", es: "Yoigo" },
    role: { en: "Customer service", es: "Atención al cliente" },
    period: { en: "Nov 2017 - Jul 2018", es: "Nov 2017 - Jul 2018" },
    logo: "",
    logoAlt: { en: "", es: "" },
    summary: { en: "Telephone support for mobile and broadband customers.", es: "Atención telefónica a clientes de telefonía e internet." },
    responsibilities: {
      en: ["Handled billing enquiries and Wi-Fi and router issues.", "Coordinated shipments and technician appointments."],
      es: ["Resolución de consultas de facturación e incidencias de wifi y router.", "Gestión de envíos y citas técnicas."],
    },
  },
  {
    company: { en: "Cetelem", es: "Cetelem" },
    role: { en: "Back Office Administrator", es: "Administrativo de back office" },
    period: { en: "Sep 2016 - Sep 2017", es: "Sep 2016 - Sep 2017" },
    logo: "",
    logoAlt: { en: "", es: "" },
    summary: { en: "Back-office support for credit operations.", es: "Apoyo administrativo a las operaciones de crédito." },
    responsibilities: {
      en: ["Validated financial and corporate documents for financing applications.", "Followed regulatory and KYC procedures."],
      es: ["Validación de documentación financiera y societaria para expedientes de financiación.", "Aplicación de los procedimientos regulatorios y de identificación de clientes (KYC)."],
    },
  },
];

export function getExperienceEntries(locale: Locale): ExperienceEntry[] {
  return entries.map((entry) => ({
    company: entry.company[locale],
    role: entry.role[locale],
    period: entry.period[locale],
    logo: entry.logo,
    logoAlt: entry.logoAlt[locale],
    summary: entry.summary[locale],
    responsibilities: entry.responsibilities[locale],
  }));
}

export function getExperienceSnapshot(locale: Locale): SnapshotEntry[] {
  return getExperienceEntries(locale).slice(0, 4).map(({ company, logo, logoAlt, summary }) => ({
    company, logo, logoAlt, description: summary,
  }));
}

export const experienceEntries = getExperienceEntries("en");
export const experienceSnapshot = getExperienceSnapshot("en");

