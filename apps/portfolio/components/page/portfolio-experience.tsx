"use client";

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";

let available: boolean | undefined;

function hasWebGL() {
  if (available === undefined) {
    try {
      const context = document.createElement("canvas").getContext("webgl2", { alpha: true, antialias: true });
      available = Boolean(context);
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      available = false;
    }
  }
  return available;
}

const subscribe = () => () => {};
const serverSnapshot = () => true;

function HomepageExperience({ children, contact }: { children: ReactNode; contact: ReactNode }) {
  const supported = useSyncExternalStore(subscribe, hasWebGL, serverSnapshot);
  const [dismissed, setDismissed] = useState(false);

  if (supported) return children;

  return (
    <main className="relative isolate min-h-dvh">
      {contact}
      {!dismissed && (
        <aside aria-label="WebGL notice" className="fixed left-1/2 top-4 z-50 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-border bg-popover px-4 py-2 text-sm text-popover-foreground shadow-lg">
          <p role="status">Enable WebGL to see the full site. You can still contact me below.</p>
          <button type="button" aria-label="Dismiss WebGL notice" className="rounded-full p-2 text-lg hover:bg-accent" onClick={() => setDismissed(true)}>×</button>
        </aside>
      )}
    </main>
  );
}

export default function PortfolioExperience(props: { children: ReactNode; contact: ReactNode }) {
  return usePathname() === "/" ? <HomepageExperience {...props} /> : props.children;
}
