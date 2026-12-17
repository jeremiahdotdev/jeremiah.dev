"use client";

import { useReducedMotion } from "./use-reduced-motion";
import { useEffect, useRef, useState } from "react";
import BlockBackdrop from "./block-backdrop";
import { blocks } from "./hero-block-layout";

export default function HeroBlocks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handlesRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    async function enhance() {
      try {
        const { mountBlockScene } = await import("./hero-block-scene");
        if (!cancelled && canvasRef.current && handlesRef.current) {
          dispose = mountBlockScene(canvasRef.current, handlesRef.current, setReady);
        }
      } catch {
        // The decorative CSS scene remains visible if the chunk or GPU is unavailable.
      }
    }
    void enhance();
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reducedMotion]);

  return (
    <div className="hero-block-stage pointer-events-none absolute inset-0 z-10 overflow-hidden" data-ready={ready}>
      <BlockBackdrop />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div ref={handlesRef} hidden={!ready} className="absolute inset-0">
        {blocks.map((block, i) => (
          <button key={block.cell} type="button" aria-label={`Move block ${i + 1} with the arrow keys`}
            className="absolute left-0 top-0 select-none rounded-sm bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground" />
        ))}
      </div>
    </div>
  );
}
