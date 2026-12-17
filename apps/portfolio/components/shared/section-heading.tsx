import { cn } from "@/lib/utils";
import { Typography } from "@/components/ui/typography";

export default function SectionHeading({ label, metadata, className, as: Label = "span" }: {
  label: string;
  metadata?: string;
  className?: string;
  as?: "span" | "h2";
}) {
  return (
    <div className={cn("flex w-full items-center gap-4", className)}>
      <Typography as={Label} variant="label">{label}</Typography>
      <span aria-hidden="true" className="h-px min-w-4 flex-1 bg-foreground/30" />
      {metadata && <div className="shrink-0 text-right"><Typography as="span" variant="label">{metadata}</Typography></div>}
    </div>
  );
}
