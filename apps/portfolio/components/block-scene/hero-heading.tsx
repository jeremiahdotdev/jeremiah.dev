"use client";

import { useReducedMotion } from "./use-reduced-motion";
import { useEffect, useRef } from "react";
import Wordmark from "@/components/shared/wordmark";
import { Typography } from "@/components/ui/typography";

const cursorSize = "aspect-square w-[clamp(0.625rem,1.55vw,1.5rem)]";
const cursorFace = "bg-[url(/hero-cursor.svg)] bg-contain bg-center bg-no-repeat drop-shadow-[0_1px_1.5px_rgb(52_31_16/35%)]";

export default function HeroHeading({ name }: { name: string }) {
  const heading = useRef<HTMLHeadingElement>(null);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const hero = heading.current?.closest("section");
    if (!hero) return;

    const slot = hero.querySelector<HTMLElement>("[data-cursor-slot]");
    if (!slot) return;
    const sprite = document.createElement("span");
    sprite.className = `${cursorSize} ${cursorFace} pointer-events-none absolute left-0 top-0 z-20 hidden [[data-cursor-away]_&]:block`;
    sprite.setAttribute("aria-hidden", "true");
    hero.append(sprite);

    type Point = { x: number; y: number };
    let position: Point;
    let pointer: Point | undefined;
    let frame = 0;

    const dockPosition = () => {
      const rect = hero.getBoundingClientRect();
      const marker = slot.getBoundingClientRect();
      return { x: marker.left + marker.width / 2 - rect.left, y: marker.top + marker.height / 2 - rect.top };
    };

    function place(point: Point) {
      position = point;
      sprite.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
    }

    function glide() {
      cancelAnimationFrame(frame);
      const start = position;
      const started = performance.now();
      function advance(time: number) {
        const progress = Math.min(1, Math.max(0, (time - started) / 240));
        const ease = 1 - (1 - progress) ** 3;
        const end = pointer ?? dockPosition();
        place({ x: start.x + (end.x - start.x) * ease, y: start.y + (end.y - start.y) * ease });
        if (progress < 1) {
          frame = requestAnimationFrame(advance);
        } else {
          frame = 0;
          if (!pointer) hero?.removeAttribute("data-cursor-away");
        }
      }
      frame = requestAnimationFrame(advance);
    }

    function dock() {
      if (!pointer) return;
      pointer = undefined;
      hero?.removeAttribute("data-cursor-active");
      glide();
    }

    function follow(event: PointerEvent) {
      if (!hero || event.pointerType !== "mouse") return;
      const entering = !pointer;
      const rect = hero.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (entering) {
        if (!frame) place(dockPosition());
        hero.setAttribute("data-cursor-active", "");
        hero.setAttribute("data-cursor-away", "");
        glide();
      } else if (!frame) {
        place(pointer);
      }
    }

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    hero.addEventListener("pointerenter", follow, options);
    hero.addEventListener("pointermove", follow, options);
    hero.addEventListener("pointerleave", dock, options);
    hero.addEventListener("focusin", dock, options);
    window.addEventListener("focus", dock, options);
    window.addEventListener("blur", dock, options);
    document.addEventListener("visibilitychange", dock, options);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) dock();
    });
    observer.observe(hero);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeAttribute("data-cursor-active");
      hero.removeAttribute("data-cursor-away");
      listeners.abort();
      observer.disconnect();
      sprite.remove();
    };
  }, [reducedMotion, name]);

  return (
    <h1 ref={heading} aria-label={name} className="whitespace-nowrap text-center text-foreground">
      <Typography as="span" variant="heroName">
        <Wordmark name={name} symbol={
          <span aria-hidden="true" data-cursor-slot className={`${cursorSize} relative mx-[0.03em] inline-block translate-x-[3px] translate-y-[2px]`}>
            <span className="absolute inset-0 bg-gradient-to-b from-[#686868] to-[#aaa] opacity-[.65] [mask:url(/hero-cursor.svg)_center/contain_no-repeat]" />
            <span className={`${cursorFace} absolute inset-0 [[data-cursor-away]_&]:invisible`} />
          </span>
        } />
      </Typography>
    </h1>
  );
}
