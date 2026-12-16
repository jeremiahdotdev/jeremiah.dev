import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

// Shared variants own all responsive typography; callers only choose semantics.
const typographyVariants = cva("not-italic", {
  variants: {
    variant: {
      heroLead:
        "block font-serif font-normal text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight tracking-tight",
      heroName:
        "block font-sans font-extrabold text-[clamp(2.5rem,5vw,4.75rem)] leading-tight tracking-tighter [overflow-wrap:anywhere]",
      previewLoading:
        "font-sans font-extrabold text-xl sm:text-2xl leading-tight tracking-tight uppercase text-foreground",
      display:
        "font-bold font-sans text-[clamp(2.5rem,5vw,4.75rem)] leading-tight tracking-tighter normal-case text-foreground [overflow-wrap:anywhere]",
      projectBody:
        "font-sans text-base xl:text-lg 2xl:text-xl leading-snug text-muted-foreground",
      projectTitle:
        "font-bold font-sans text-[1.95rem]/none sm:text-[2.4375rem]/none lg:text-[2.925rem]/none tracking-tighter normal-case text-foreground [overflow-wrap:anywhere]",
      heading:
        "font-bold font-sans text-[clamp(2rem,4vw,3.75rem)] leading-tight tracking-tighter normal-case text-foreground [overflow-wrap:anywhere]",
      title:
        "font-bold font-sans text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight normal-case text-foreground",
      academicLabel:
        "font-[family-name:var(--font-academic-serif),Georgia,serif] font-light text-base sm:text-lg 2xl:text-3xl leading-tight text-muted-foreground",
      subtitle:
        "font-bold font-sans text-xl sm:text-2xl lg:text-3xl 2xl:[.academic-perspective-surface_&]:text-4xl leading-tight tracking-tight normal-case text-foreground",
      intro:
        "font-normal font-serif text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight tracking-tight normal-case text-muted-foreground [overflow-wrap:anywhere]",
      body:
        "font-normal font-sans text-base sm:text-lg lg:text-xl leading-relaxed tracking-normal normal-case text-muted-foreground",
      alt:
        "font-normal font-sans text-lg xl:text-xl 2xl:text-2xl leading-relaxed tracking-normal normal-case text-muted-foreground",
      label:
        "font-semibold font-sans text-base leading-normal tracking-tight normal-case tabular-nums text-foreground sm:text-lg",
      eyebrow:
        "font-medium font-sans text-sm 2xl:[.academic-perspective-surface_&]:text-lg leading-normal normal-case tabular-nums text-muted-foreground",
      caption:
        "font-normal font-sans text-sm lg:text-base leading-normal tracking-normal normal-case tabular-nums text-muted-foreground [[data-fitting]_&]:tracking-tight",
      menuHeading:
        "font-sans font-normal text-3xl leading-tight tracking-tight text-foreground",
      fieldLabel:
        "font-sans font-medium text-sm leading-normal text-foreground",
      navigation:
        "font-normal font-sans xl:font-serif text-base leading-normal tracking-normal normal-case text-foreground/75 [[aria-current=location]_&]:text-foreground",
      error:
        "font-normal font-sans text-sm leading-normal tracking-normal normal-case text-red-600 dark:text-red-400 lg:text-base",
    },
    noWrap: {
      true: "whitespace-nowrap",
    },
    hoverable: {
      true: "transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 group-hover/typography:opacity-60 group-focus-visible/typography:opacity-60 motion-reduce:transition-none",
    },
  },
})

type TypographyVariant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>
type TypographyElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "small" | "label" | "blockquote"

type TypographyProps<T extends TypographyElement = "p"> = {
  as?: T
  variant: TypographyVariant
  noWrap?: boolean
  forceWrap?: boolean
  hoverable?: boolean
  className?: never
  style?: never
} & Omit<React.ComponentPropsWithRef<T>, "as" | "className" | "style" | "color">

function Typography<T extends TypographyElement = "p">({
  as,
  variant,
  noWrap,
  forceWrap,
  hoverable,
  children,
  ...props
}: TypographyProps<T>) {
  return React.createElement(as ?? "p", {
    ...props,
    // Also prevent styles injected by a composing component from overriding the variant.
    className: typographyVariants({ variant, noWrap, hoverable }),
    style: undefined,
  }, forceWrap && typeof children === "string"
    ? <>{children.split(" ")[0]}<br />{children.split(" ").slice(1).join(" ")}</>
    : children)
}

export { Typography }
export type { TypographyProps, TypographyVariant }
