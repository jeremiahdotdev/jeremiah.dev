import type { ReactNode } from "react";
import { forwardRef, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

type ResponseMessageProps = {
  animate?: boolean;
  children: ReactNode;
  control?: ReactNode;
  kind?: "assistant" | "user";
  label?: string;
  tone?: "default" | "error";
};

function subscribeToMotionPreference(notify: () => void) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function AnimatedContent({
  animate = false,
  text,
}: {
  animate?: boolean;
  text: string;
}) {
  const [visibleText, setVisibleText] = useState("");

  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const reveal = animate && !reducedMotion;

  useEffect(() => {
    if (!reveal) {
      return;
    }

    let index = 0;
    const intervalId = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(intervalId);
      }
    }, 12);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [reveal, text]);

  return (
    <p className="relative m-0 whitespace-pre-wrap">
      {reveal ? visibleText : text}
    </p>
  );
}

function BubbleOutline({ outgoing }: { outgoing: boolean }) {
  const outline = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const path = outline.current;
    const svg = path?.ownerSVGElement;
    if (!path || !svg) return;

    // Draw the tail and body as a single perimeter, even at fractional widths.
    function draw(width: number, height: number) {
      const r = Math.min(22, (width - 1) / 2, (height - 1) / 2);
      const right = width - 0.5;
      const bottom = height - 0.5;
      path!.setAttribute("d", [
        `M 0.5 ${r + 0.5} Q 0.5 0.5 ${r + 0.5} 0.5`,
        `H ${right - r} Q ${right} 0.5 ${right} ${r + 0.5}`,
        `V ${bottom - r} Q ${right} ${bottom} ${right - r} ${bottom}`,
        `H 14 q -7 0 -10.5 -3.2 q -4.5 3 -10 1.9 q 7 -4.2 7 -14.2 Z`,
      ].join(" "));
    }

    const bounds = svg.getBoundingClientRect();
    draw(bounds.width, bounds.height);
    const observer = new ResizeObserver(([entry]) => draw(entry.contentRect.width, entry.contentRect.height));
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${outgoing ? "-scale-x-100" : ""}`}>
      <path ref={outline} fill="var(--fill)" stroke="var(--edge)" strokeLinejoin="round" />
    </svg>
  );
}

export const ResponseMessage = forwardRef<HTMLElement, ResponseMessageProps>(
  function ResponseMessage(
    {
      animate = false,
      children,
      control,
      kind = "assistant",
      label = "jeremiah.dev",
      tone = "default",
    },
    ref,
  ) {
    const outgoing = kind === "user";
    return (
      <section
        aria-label={label}
        className={`relative flex w-fit max-w-[86%] flex-col gap-1 motion-safe:animate-[bubble-rise_220ms_ease-out] sm:max-w-[78%] ${
          outgoing ? "ml-auto items-end" : "mr-auto items-start"
        }`}
        ref={ref}
      >
        <div
          className={`relative max-w-full px-4 py-2.5 leading-6 text-app-foreground [overflow-wrap:anywhere] sm:px-5 ${
            outgoing ? "[--fill:var(--bubble-user-background)]" : "[--fill:var(--bubble-background)]"
          } ${tone === "error" ? "[--edge:var(--line-strong)]" : "[--edge:var(--line)]"}`}
        >
          <BubbleOutline outgoing={outgoing} />
          <AnimatedContent animate={animate} text={String(children)} />
        </div>
        <div className="flex items-center gap-2 px-1 text-xs text-app-label">
          <span>{label}</span>
          {control}
        </div>
      </section>
    );
  },
);
