import CompanyLogo from "@/components/sections/CompanyLogo";

import type { SnapshotEntry } from "@/lib/experience";

export default function ExperienceSnapshotCard({ company, logo, logoAlt, description }: SnapshotEntry) {
  return (
    <article className="card-surface-soft rounded-[1.5rem] p-5 transition hover:-translate-y-1 hover:border-white/16 hover:shadow-[0_30px_70px_-46px_rgba(2,6,23,1)]">
      <div className="flex min-h-14 flex-wrap items-center gap-3">
        <CompanyLogo company={company} logo={logo} logoAlt={logoAlt} />
        <h3 className="min-w-28 flex-1 text-base font-semibold text-white">{company}</h3>
      </div>
      <p className="text-muted mt-4 text-sm leading-6">{description}</p>
    </article>
  );
}
