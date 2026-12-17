import { flatGridClassName } from "./flat-grid";

export default function CircleGrid() {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden rounded-full border border-foreground/10 ${flatGridClassName} dark:border-black/10 shadow-[inset_0_3px_6px_rgba(0,0,0,0.16),inset_0_12px_24px_rgba(0,0,0,0.12),inset_0_-1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_4px_8px_rgba(0,0,0,0.28),inset_0_16px_28px_rgba(0,0,0,0.18),inset_0_-1px_0_rgba(255,255,255,0.3)] md:block`} />
  );
}
