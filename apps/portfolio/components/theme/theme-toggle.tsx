"use client";

import { navIconClassName } from "@/components/controls/nav-icon";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useDictionary } from "@/components/content/content-provider";
import { cn } from "@/lib/utils";
import { Typography } from "@/components/ui/typography";

const subscribe = () => () => {};

export default function ThemeToggle({ className }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme();
  const $t = useDictionary();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const isDark = mounted && resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const Icon = isDark ? Sun : Moon;
  const themeLabel = isDark ? $t.theme.light : $t.theme.dark;
  const label = themeLabel.charAt(0).toUpperCase() + themeLabel.slice(1);

  function toggleTheme() {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      // Apply the new theme before the browser captures the second snapshot.
      flushSync(() => setTheme(nextTheme));
    });
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={toggleTheme}
      className={cn("inline-flex items-center gap-2", className)}
    >
      <Icon aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-slate)] size-5 shrink-0`} />
      <Typography as="span" variant="navigation">{label}</Typography>
    </button>
  );
}
