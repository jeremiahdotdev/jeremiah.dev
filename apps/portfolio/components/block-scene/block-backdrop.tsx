import "./block-scene.css";
import type { CSSProperties } from "react";
import { atlas, blocks, referenceSize } from "./hero-block-layout";

function scaledLength(length: number) {
  return `min(${length * 100 / referenceSize.width}cqw, ${length * 100 / referenceSize.height}cqh)`;
}

export default function BlockBackdrop() {
  return (
    <div aria-hidden="true" className="hero-block-still pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
      {blocks.map(({ cell, x, y, mobileY, width, height, colorToken }) => (
        <span key={cell} className="hero-block-sprite" style={{
          backgroundColor: `var(${colorToken})`,
          "--x": `${x * 100}%`,
          "--y": `${y * 100}%`,
          "--mobile-y": `${(mobileY ?? y) * 100}%`,
          "--half-width": scaledLength(width / 2),
          "--half-height": scaledLength(height / 2),
          width: scaledLength(atlas.cellWidth),
          aspectRatio: atlas.cellWidth / atlas.cellHeight,
          "--atlas-size": `${atlas.columns * 100}% ${atlas.rows * 100}%`,
          "--atlas-position": `${(cell % atlas.columns) * 100 / (atlas.columns - 1)}% ${Math.floor(cell / atlas.columns) * 100 / (atlas.rows - 1)}%`,
        } as CSSProperties} />
      ))}
    </div>
  );
}
