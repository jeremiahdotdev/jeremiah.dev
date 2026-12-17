"use client";

import { navIconClassName } from "@/components/controls/nav-icon";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BookText, BriefcaseBusiness, SquareCode, FileText, Home, Linkedin, Mail, MessageCircle, PanelsTopLeft, X } from "lucide-react";
import Wordmark from "@/components/shared/wordmark";
import { Typography } from "@/components/ui/typography";
import { useDictionary } from "@/components/content/content-provider";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import ThemeToggle from "@/components/theme/theme-toggle";
import ResourcesMenu from "./resources-menu";

const menuItemClassName = "flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-foreground hover:bg-accent aria-[current=location]:bg-primary/15 aria-[current=location]:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring";

export default function Menu() {
  const $t = useDictionary();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const currentId = pathname === "/" ? activeId : "";
  const navigationIcons = {
    [$t.home.id]: { Icon: Home, hue: "var(--palette-orange)" },
    [$t.academics.id]: { Icon: BookText, hue: "var(--palette-blue)" },
    [$t.career.id]: { Icon: BriefcaseBusiness, hue: "var(--palette-forest)" },
    [$t.projects.id]: { Icon: SquareCode, hue: "var(--palette-purple)" },
    [$t.contact.id]: { Icon: Mail, hue: "var(--palette-clay)" },
  };
  const links = $t.navigation.map(({ id, heading, icon }) => ({
    label: heading,
    href: `/#${id}`,
    id,
    icon,
  }));

  function sectionIcon(id: string, icon?: string) {
    const section = navigationIcons[id];
    if (section) {
      const { Icon, hue } = section;
      return <Icon aria-hidden="true" className={`${navIconClassName} size-5 shrink-0`} style={{ "--icon-hue": hue } as CSSProperties} />;
    }

    if (!icon) return null;
    return <span aria-hidden="true" className="bg-primary [mask-position:center] [mask-size:contain] [mask-repeat:no-repeat] size-5 shrink-0" style={{ maskImage: `url("${icon}")` }} />;
  }

  useEffect(() => {
    const desktopNavigation = window.matchMedia("(min-width: 1280px)");
    function closeMobileMenu(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktopNavigation.addEventListener("change", closeMobileMenu);
    return () => desktopNavigation.removeEventListener("change", closeMobileMenu);
  }, []);

  useEffect(() => {
    const sections = $t.navigation.map(({ id }) => id)
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveId(entry.target.id);
      }
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [$t, pathname]);

  if (pathname.startsWith("/studio")) return null;

  return (
    <>
      <nav aria-label={$t.menu.description} className="fixed bottom-4 left-1/2 z-40 hidden w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-popover px-1.5 py-1.5 text-foreground shadow-sm shadow-foreground/10 xl:flex">
        <ThemeToggle className={menuItemClassName} />
        <ResourcesMenu className={menuItemClassName} />
        {links.map(({ id, label, href, icon }) => (
          <Link key={id} href={href} onClick={() => setActiveId(id)} aria-current={id === currentId ? "location" : undefined} className={menuItemClassName}>
            {sectionIcon(id, icon)}
            <Typography as="span" variant="navigation">{label}</Typography>
          </Link>
        ))}
        <a href={$t.links.ai} target="_blank" rel="noopener noreferrer" className={menuItemClassName}>
          <MessageCircle aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-olive)] size-5 shrink-0`} />
          <Typography as="span" variant="navigation">{$t.controls.myAi}</Typography>
          <ArrowUpRight aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-olive)] size-4 shrink-0`} />
        </a>
      </nav>
      <div className="fixed bottom-4 left-1/2 z-40 flex w-max -translate-x-1/2 items-center rounded-xl border border-border bg-popover text-foreground shadow-sm shadow-foreground/10 xl:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label={$t.menu.toggle} className="flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            <PanelsTopLeft aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-orange)] size-5`} />
            <Typography as="span" variant="navigation">{$t.menu.label}</Typography>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full flex-col gap-0 overflow-y-auto bg-popover px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-foreground sm:max-w-md sm:px-8">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-foreground/20 pb-4">
              <SheetTitle asChild>
                <Typography as="h2" variant="menuHeading" aria-label={$t.menu.heading}>
                  <Wordmark name={$t.menu.heading} />
                </Typography>
              </SheetTitle>
              <SheetClose aria-label={$t.menu.close} className="flex size-11 shrink-0 items-center justify-center rounded-sm hover:bg-accent"><X aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-orange)] size-5`} /></SheetClose>
            </div>
            <SheetDescription className="sr-only">{$t.menu.description}</SheetDescription>
            <div className="mt-6"><Typography as="span" variant="navigation">{$t.menu.navigation}</Typography></div>
            <nav aria-label={$t.menu.description} className="mt-3 flex shrink-0 flex-col gap-1">
              {links.map(({ id, label, href, icon }) => (
                <SheetClose asChild key={id}>
                  <Link href={href} onClick={() => setActiveId(id)} aria-current={id === currentId ? "location" : undefined} className={menuItemClassName}>
                    {sectionIcon(id, icon)}
                    <Typography as="span" variant="navigation">{label}</Typography>
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto shrink-0 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/20 py-3">
                <ThemeToggle className={menuItemClassName} />
                <a href={$t.links.ai} target="_blank" rel="noopener noreferrer" className={menuItemClassName}>
                  <MessageCircle aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-olive)] size-5 shrink-0`} />
                  <Typography as="span" variant="navigation">{$t.controls.myAi}</Typography>
                  <ArrowUpRight aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-olive)] size-4 shrink-0`} />
                </a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-foreground/20 pt-5">
                <a href={$t.links.linkedIn} target="_blank" rel="noopener noreferrer" aria-label={$t.controls.linkedIn} className="inline-flex min-h-11 items-center gap-2 underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                  <Linkedin aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-blue)] size-5 shrink-0`} />
                  <Typography as="span" variant="navigation">{$t.menu.linkedIn}</Typography><ArrowUpRight aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-blue)] size-3.5`} />
                </a>
                <a href={$t.links.resume} target="_blank" rel="noopener noreferrer" aria-label={$t.controls.resume} className="inline-flex min-h-11 items-center gap-2 underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                  <FileText aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-umber)] size-5 shrink-0`} />
                  <Typography as="span" variant="navigation">{$t.menu.resume}</Typography><ArrowUpRight aria-hidden="true" className={`${navIconClassName} [--icon-hue:var(--palette-umber)] size-3.5`} />
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
