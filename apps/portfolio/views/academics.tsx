import { Typography } from "@/components/ui/typography";
import SectionHeading from "@/components/shared/section-heading";
import SectionContainer from "@/components/shared/section-container";
import PageSection from "@/components/page/page-section";
import { PageSectionVariant } from "@/types/page";
import { getAcademicData } from "@/server/getAcademicData";
import AcademicBadges from "@/components/academics/academic-badges";
import AcademicPerspective from "@/components/academics/academic-perspective";
import type { Dictionary } from "@/types/dictionary";

const dividerClasses = "text-[color:color-mix(in_srgb,var(--divider-hue)_72%,black)] dark:text-[color:color-mix(in_srgb,var(--divider-hue)_55%,white)] [&_span]:text-inherit [&_p]:text-inherit [&>[aria-hidden=true]]:bg-current [&>[aria-hidden=true]]:opacity-[.55]";
const focusHues = [
  "[--divider-hue:var(--palette-orange)]",
  "[--divider-hue:var(--palette-forest)]",
  "[--divider-hue:var(--palette-ochre)]",
];

export default async function Academics({ dictionary: $t }: { dictionary: Dictionary }) {
  const academics = await getAcademicData($t.timeline.endDateDefault);
  const startYear = academics.startDate.match(/\d{4}/)?.[0] ?? academics.startDate;
  const endYear = academics.endDate.match(/\d{4}/)?.[0] ?? academics.endDate;

  return (
    <PageSection
      id={$t.academics.id}
      variant={PageSectionVariant.Secondary}
      className="lg:h-svh lg:max-h-svh lg:overflow-hidden lg:pb-0"
      backdrop={
        <div className="pointer-events-none absolute inset-y-4 right-8 hidden w-[calc(45%-2rem)] items-center justify-center lg:flex">
          <AcademicPerspective content={$t.academics.perspective} />
        </div>
      }
    >
      <SectionContainer className="flex min-h-0 flex-1 flex-col gap-4 lg:scrollbar-hidden lg:overflow-y-auto lg:pb-4 hsm:gap-6 hlg:gap-10 h2xl:gap-14">
        <header className="min-w-0 shrink-0 lg:w-[55%] lg:pr-12 xl:pr-16">
          <SectionHeading className={`${dividerClasses} [--divider-hue:var(--palette-blue)]`} label={$t.academics.heading} metadata={`${startYear}–${endYear}`} />
          <div className="mt-4 hlg:mt-6">
            <Typography as="h2" variant="heading">
              <a href={$t.academics.cofo} target="_blank" rel="noopener noreferrer" className="hover:opacity-75">{academics.institution}</a>
            </Typography>
          </div>
          <div className="mt-4 hlg:mt-6">
            <Typography variant="intro">
              {$t.academics.intro}
            </Typography>
          </div>
        </header>
        <div className="flex min-w-0 flex-col justify-center lg:w-[55%] lg:flex-1 lg:shrink-0 lg:pb-20 lg:pr-12 xl:pr-16">
          <div className="sr-only"><Typography as="h3" variant="title">{$t.academics.focus.heading}</Typography></div>
          <div className="flex h-full flex-col justify-between lg:gap-6">
            {academics.focuses.map((focus, index) => {
              const commendations = academics.commendations.filter((commendation) => commendation.focusKey === focus.key);
              return (
                <article key={focus.key} className={`${focusHues[index % focusHues.length]} border-l border-[color:color-mix(in_srgb,var(--divider-hue)_50%,transparent)] pl-5 sm:pl-6 hsm:py-2 hlg:py-4 h2xl:py-6`}>
                  <div className={`${dividerClasses} flex items-center gap-4`}>
                    <div className="shrink-0"><Typography as="span" variant="eyebrow">{focus.type}</Typography></div>
                    {focus.gpa && (
                      <>
                        <span aria-hidden="true" className="h-px min-w-4 flex-1 bg-foreground/20" />
                        <div className="shrink-0"><Typography variant="caption">{$t.academics.focus.gpaLabel} {focus.gpa}</Typography></div>
                      </>
                    )}
                  </div>
                  <div className="mt-2">
                    <Typography as="h4" variant="title">{focus.name}</Typography>
                  </div>
                  <div className="mt-2 hlg:mt-3">
                    <Typography as="div" variant="alt">{focus.description}</Typography>
                  </div>
                  {commendations.length > 0 && <AcademicBadges awards={commendations} label={$t.academics.awardsLabel} classNames="hsm:mt-3 hlg:mt-4" />}
                </article>
              );
            })}
          </div>
        </div>
        <div className="hidden min-w-0 items-center justify-center md:flex lg:hidden">
          <AcademicPerspective content={$t.academics.perspective} />
        </div>
      </SectionContainer>
    </PageSection>
  );
}
