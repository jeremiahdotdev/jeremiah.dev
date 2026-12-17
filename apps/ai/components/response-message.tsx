import type { ReactNode } from "react";
import { forwardRef, useEffect, useState, useSyncExternalStore } from "react";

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
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${outgoing ? "-scale-x-100" : ""}`}>
            <div className="absolute inset-0 rounded-[22px] rounded-bl-none border border-[var(--edge)] bg-[var(--fill)] [clip-path:polygon(0_0,100%_0,100%_100%,16px_100%,16px_calc(100%-16px),0_calc(100%-16px))]" />
            {/* Replace the lower corner, rather than attaching a triangle over its border. */}
            <svg className="absolute -left-2 bottom-0 h-4 w-6" viewBox="0 0 24 16">
              <path fill="var(--fill)" d="M8 0H24V16H22Q15 16 11.5 12.8Q7 15.4 1.5 14.2Q8 10 8 0Z" />
              <path fill="none" stroke="var(--edge)" strokeLinejoin="round" d="M8.5 0Q8.5 10 1.5 14.2Q7 15.4 11.5 12.3Q15 15.5 22 15.5H24" />
            </svg>
          </div>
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
