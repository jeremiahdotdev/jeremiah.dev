"use client";

import { useDictionary } from "@/components/content/content-provider";
import { Typography } from "@/components/ui/typography";
import { formatTemplate } from "@/lib/format-template";
import type { Skill } from "@/types/skill";
import SkillLogo from "./skill-logo";

export default function SkillCard({ skill }: { skill: Skill }) {
  const $t = useDictionary();

  return (
    <a
      href={skill.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={formatTemplate($t.career.skills.websiteAria, { skill: skill.subtitle })}
      className="flex aspect-square w-full min-w-0 flex-col items-center justify-center gap-1 self-start rounded-lg border border-border bg-card px-1.5 py-2 text-center transition-colors hover:border-primary/60 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
    >
      <div className="flex h-12 w-full shrink-0 items-center justify-center md:h-20">
        <SkillLogo skill={skill} />
      </div>
      <Typography as="span" variant="badge">
        {skill.subtitle === "React Native" ? "Native" : skill.subtitle}
      </Typography>
    </a>
  );
}
