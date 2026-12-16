import { Typography } from "@/components/ui/typography";

export default function ProjectTitle({ name }: { name: string }) {
  return (
    <Typography as="h3" variant="projectTitle">
      {name}
    </Typography>
  );
}
