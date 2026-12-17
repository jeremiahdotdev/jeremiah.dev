"use client";

import { memo, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const isLight = resolvedTheme === "light";
  const Icon = isLight ? Moon : Sun;

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setIsMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(id);
    };
  }, []);

  return (
    <button
      aria-label="Toggle theme"
      className="grid size-11 cursor-pointer place-items-center rounded-full text-app-footer transition-colors hover:text-app-foreground focus-visible:outline focus-visible:outline-app-muted"
      onClick={() => isMounted && setTheme(isLight ? "dark" : "light")}
      type="button"
    >
      {isMounted && <Icon aria-hidden="true" className="size-8 rounded-full border border-app-line p-1.5" />}
    </button>
  );
}

export default memo(ThemeToggle);
