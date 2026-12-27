import Image from "next/image";
import type { ExperienceEntry } from "@/lib/experience";
import { currentCompany } from "@/lib/site";

type Props = Pick<ExperienceEntry, "company" | "logo" | "logoAlt">;

export default function CompanyLogo({ company, logo, logoAlt }: Props) {
  if (!logo) {
    return (
      <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand/40 text-xl text-brand">
        {company[0]}
      </span>
    );
  }

  if (company === currentCompany) {
    return <Image src={logo} alt={logoAlt} width={257} height={86} unoptimized className="h-auto w-28 shrink-0 rounded-lg" />;
  }

  return <Image src={logo} alt={logoAlt} width={56} height={56} className="h-14 w-14 shrink-0 object-contain" />;
}
