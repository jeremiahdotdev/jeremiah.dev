"use client";

import { useEffect, useRef, useState } from "react";

export const gridBandClassName = "relative -mx-4 border-y border-border/60 bg-[#fdfcf8] px-4 shadow-[inset_0_6px_9px_-6px_rgb(48_34_21/0.32),inset_0_-4px_7px_-5px_rgb(48_34_21/0.22)] dark:bg-[var(--grid-surface)] dark:shadow-[inset_0_6px_9px_-6px_rgb(0_0_0/0.65),inset_0_-4px_7px_-5px_rgb(0_0_0/0.45)] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8";

const cellSize = 24;

function gridPath(width: number, height: number) {
  const cx = width / 2;
  const cy = height / 2;
  if (!cx || !cy) return "";
  const lines: string[] = [];

  // Equal steps along the half-cylinder project to tighter rows at either lip.
  const arcStep = cellSize / cy;
  const halfRows = Math.floor(Math.PI / (2 * arcStep));
  for (let row = -halfRows; row <= halfRows; row++) {
    const y = cy + cy * Math.sin(row * arcStep);
    if (Math.min(y, height - y) > 2) lines.push(`M0 ${y}H${width}`);
  }

  const halfColumns = Math.ceil(cx / cellSize);
  for (let column = -halfColumns; column <= halfColumns; column++) {
    const offset = column * cellSize;
    if (column === 0) {
      lines.push(`M${cx} 0V${height}`);
      continue;
    }

    // Scale curvature with band height so both cutouts have the same profile.
    const flare = (offset / cx) * cy * 0.45;
    const rimX = cx + offset + flare;
    const sweep = column > 0 ? 0 : 1;
    lines.push(`M${rimX} 0A${Math.abs(flare)} ${cy} 0 0 ${sweep} ${rimX} ${height}`);
  }
  return lines.join("");
}

export default function CylindricalGrid() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setPath(gridPath(width, height));
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full fill-none stroke-current text-foreground/10 dark:text-foreground/[var(--grid-line-opacity)]">
      <path d={path} />
    </svg>
  );
}
