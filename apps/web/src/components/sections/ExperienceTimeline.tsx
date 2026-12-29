import CompanyLogo from "@/components/sections/CompanyLogo";
import type { ExperienceEntry } from "@/lib/experience";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

export default function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <div className="space-y-6">
      {entries.map((entry, index) => (
        <article
          key={`${entry.company}-${entry.period}`}
          id={index === 0 ? "current-role" : undefined}
          className="card-surface relative scroll-mt-32 rounded-[1.8rem] p-6 md:scroll-mt-28 md:p-7"
        >
          {index < entries.length - 1 ? (
            <span className="absolute left-9 top-24 hidden h-[calc(100%+1.5rem)] w-px bg-white/10 md:block" aria-hidden="true" />
          ) : null}

          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <div className="flex flex-wrap items-center gap-3 md:w-72 md:flex-shrink-0">
              <CompanyLogo company={entry.company} logo={entry.logo} logoAlt={entry.logoAlt} />
              <div className="min-w-36 flex-1">
                <p className="eyebrow-label text-[0.72rem] font-semibold uppercase">{entry.period}</p>
                <h2 className="mt-1 text-xl text-white">{entry.company}</h2>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-200">{entry.role}</p>
              <p className="text-muted mt-3 text-sm leading-6">{entry.summary}</p>
              <ul className="text-muted mt-5 list-disc space-y-2 pl-4 text-sm leading-6 marker:text-brand">
                {entry.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
