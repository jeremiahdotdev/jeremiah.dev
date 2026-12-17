"use client";

import { useEffect, useState } from "react";
import type { Skill } from "@/types/skill";
import type { CareerMilestone } from "@/lib/career-milestones";
import { cn } from "@/lib/utils";
import { Typography } from "@/components/ui/typography";
import { useDictionary } from "@/components/content/content-provider";
import { formatTemplate } from "@/lib/format-template";
import { Carousel, CarouselContent, CarouselItem, CarouselNavigation, type CarouselApi } from "@/components/ui/carousel";
import CareerMilestoneCard from "./career-milestone-card";
import CylindricalGrid, { gridBandClassName } from "@/components/grid/cylindrical-grid";
import CareerSkills from "./career-skills";

const accents = [
  "[--career-accent:153_30%_35%] dark:[--career-accent:151_30%_62%]",
  "[--career-accent:208_38%_42%] dark:[--career-accent:208_42%_66%]",
  "[--career-accent:12_35%_45%] dark:[--career-accent:12_40%_66%]",
  "[--career-accent:221_72%_35%] dark:[--career-accent:221_66%_57%]",
];

export default function Timeline({ milestones, skills }: { milestones: CareerMilestone[]; skills: Skill[] }) {
  const $t = useDictionary();
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    const viewport = api.rootNode();
    let distance = 0;
    let lastWheelTime = -Infinity;
    let advanced = false;

    const handleWheel = (event: WheelEvent) => {
      const { deltaX, deltaY, deltaMode, shiftKey, ctrlKey, timeStamp } = event;
      const horizontalDelta = shiftKey && deltaX === 0 ? deltaY : deltaX;
      if (ctrlKey || horizontalDelta === 0 || (!shiftKey && Math.abs(deltaX) <= Math.abs(deltaY))) return;

      // Momentum events belong to the same swipe until the wheel stream goes quiet.
      if (timeStamp - lastWheelTime > 120) {
        distance = 0;
        advanced = false;
      }
      lastWheelTime = timeStamp;

      const forward = horizontalDelta > 0;
      if (!(forward ? api.canScrollNext() : api.canScrollPrev())) return;
      event.preventDefault();
      if (advanced) return;

      const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? viewport.clientWidth : 1;
      distance += horizontalDelta * unit;
      if (Math.abs(distance) < 32) return;

      advanced = true;
      if (distance > 0) api.scrollNext();
      else api.scrollPrev();
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [api]);

  if (!milestones.length) return null;

  return (
    <>
      <Carousel opts={{ align: "start", loop: false }} setApi={setApi} aria-label={$t.career.timeline.label} className={cn(gridBandClassName, "flex flex-auto flex-col justify-center py-4 text-foreground")}>
        <CylindricalGrid />
        <CarouselContent className="group/timeline -ml-2 items-stretch" viewportClassName="pb-1 pl-3 pr-1" fadeEdges={false}>
          {milestones.map((milestone, index) => (
            <CarouselItem key={milestone.id} aria-label={formatTemplate($t.career.timeline.roleAria, { role: milestone.role.title, employer: milestone.role.employer })} className={cn("flex basis-[90%] flex-col pl-2 sm:basis-64 lg:basis-72 hxl:lg:basis-80 h2xl:sm:basis-80", accents[milestone.employerIndex % accents.length])}>
              <div className="relative flex h-16 shrink-0 flex-col items-center pt-2 hlg:h-20">
                <Typography as="span" variant="timelineYear">{milestone.year}</Typography>
                <span aria-hidden="true" className={cn("absolute -left-2 right-0 top-12 h-px bg-career-accent/65", index === 0 && "left-1/2", index === milestones.length - 1 && "right-1/2")} />
                <span aria-hidden="true" className="absolute top-9 flex size-6 items-center justify-center rounded-full border border-career-accent bg-background">
                  <span className="size-3 rounded-full bg-career-accent" />
                </span>
                <span aria-hidden="true" className="absolute bottom-0 top-[60px] border-l border-dashed border-career-accent/65" />
              </div>
              <CareerMilestoneCard milestone={milestone} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNavigation itemLabel={$t.career.timeline.item} className="mt-2 shrink-0 px-1" />
      </Carousel>
      <CareerSkills skills={skills} tileBand />
    </>
  );
}
