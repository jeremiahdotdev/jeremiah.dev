import { cx } from "class-variance-authority";
import { Typography } from "@/components/ui/typography";
import type { Commendation } from "@/types/commendation";

type AcademicBadge = Pick<Commendation, "title" | "subtitle" | "label" | "link">;

const badgeClassName = "flex w-full min-w-0 items-center rounded-r-lg border-l-2 border-foreground/30 bg-foreground/5 px-2.5 py-1 text-left tracking-tight";

export default function AcademicBadges({ awards, label, classNames }: { awards: AcademicBadge[]; label: string; classNames?: string }) {
  return (
    <ul aria-label={label} className={cx("ml-3 mt-2 grid min-w-0 grid-cols-1 gap-1 sm:ml-4", classNames)}>
      {awards.map((award) => {
        const text = award.label ?? `${award.subtitle} ${award.title}`;
        return (
          <li key={`${award.subtitle}-${award.title}`} className="min-w-0 [overflow-wrap:anywhere]">
            {award.link ? (
              <a href={award.link} target="_blank" rel="noopener noreferrer" className={cx(badgeClassName, "hover:bg-foreground/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2")}>
                <Typography as="span" variant="badge">{text}</Typography>
              </a>
            ) : (
              <span className={badgeClassName}><Typography as="span" variant="badge">{text}</Typography></span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
