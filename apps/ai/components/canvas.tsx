"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

import { mountCanvas } from "./canvas-mount";

export function Canvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const host = hostRef.current;

    if (!host) {
      return;
    }

    const destroy = mountCanvas(host, resolvedTheme === "light" ? "light" : "dark");

    const canvas = host.querySelector("canvas");
    const reportStatus = () => setUnavailable(!destroy);
    reportStatus();
    const lost = () => setUnavailable(true);
    const restored = () => setUnavailable(false);
    canvas?.addEventListener("webglcontextlost", lost);
    canvas?.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas?.removeEventListener("webglcontextlost", lost);
      canvas?.removeEventListener("webglcontextrestored", restored);
      destroy?.();
    };
  }, [resolvedTheme]);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center [--mark-size:clamp(90px,8vw,160px)]">
        <div className="size-[var(--mark-size)] bg-[var(--mark-cut)] opacity-85 [mask:url(/monogram.svg)_center/contain_no-repeat]">
          <div className="size-full blur-[1.25px]">
            <div className="size-full bg-[var(--mark)] [mask:url(/monogram.svg)_center/contain_no-repeat]" />
          </div>
        </div>
        <div className="absolute inset-0 bg-[url(/textures/paper-grain.svg)] opacity-[var(--grain-opacity)] [mix-blend-mode:var(--grain-blend)]" />
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_calc(var(--mark-size)_+_75px)_calc(var(--mark-size)_+_55px)_at_center,transparent_20%,#0000000a_34%,#0009_68%,black_100%)]">
          <div className="absolute inset-0 opacity-[var(--fog-opacity)]" ref={hostRef} />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_farthest-corner_at_center,transparent_34%,var(--vignette-edge)_100%)]" />
      </div>
      {unavailable && !dismissed && (
        <aside aria-label="WebGL notice" className="absolute top-4 left-1/2 z-10 flex w-max max-w-[calc(100%-7rem)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-app-line-strong bg-app-background px-4 py-2 text-sm text-app-foreground shadow-lg">
          <p role="status">Enable WebGL to see the full page. Chat still works without it.</p>
          <button type="button" aria-label="Dismiss WebGL notice" className="cursor-pointer rounded-full p-2 text-lg text-app-muted hover:text-app-foreground" onClick={() => setDismissed(true)}>×</button>
        </aside>
      )}
    </>
  );
}
