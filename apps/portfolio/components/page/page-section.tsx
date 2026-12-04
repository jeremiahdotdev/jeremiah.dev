import { PageSectionVariant, type PageSectionBackground } from "@/types/page";
import { cn } from "@/lib/utils";
import type { FC, ReactNode } from "react"

interface PageSectionProps {
    children?: ReactNode | ReactNode[]
    variant: PageSectionVariant
    background?: PageSectionBackground
    id: string
    backdrop?: ReactNode
    fitViewport?: boolean
    compactContent?: boolean
    className?: string
}

const backgroundClasses: Record<PageSectionBackground, string> = {
    splash: "bg-[hsl(var(--background)/var(--page-section-splash-overlay))]",
    solid: "bg-background-secondary",
    grid: "bg-background-secondary section-grid-pattern",
};

const PageSection: FC<PageSectionProps> = ({children, variant, background, id, backdrop, fitViewport = true, compactContent = false, className}) => {
    const isPrimary = variant === PageSectionVariant.Primary;
    const backgroundClassName = backgroundClasses[background ?? (isPrimary ? "splash" : "solid")];

    const getBorderCSSForVariant = (variant: PageSectionVariant) => {
        switch(variant) {
            case PageSectionVariant.Primary:
                return "text-circuit"
            case PageSectionVariant.Secondary:
                return "text-circuit-secondary"
            case PageSectionVariant.Footer:
                return "border-border/60"
        }
    }

    if (variant === PageSectionVariant.Footer) {
        return (
            <footer className={`border-t ${getBorderCSSForVariant(variant)} ${backgroundClassName}`}>
                <div className="w-full">
                    {children}
                </div>
            </footer>
        );
    } else {
        return (
            <section id={id} className={cn(
                "min-h-svh lg:pb-20 relative flex w-full shrink-0 flex-col overflow-x-clip",
                fitViewport && "desktop-fit:h-svh desktop-fit:max-h-svh",
                backgroundClassName,
                isPrimary ? "transition-colors duration-600 ease-out" : "border-y border-border/60 shadow-lg",
                className,
            )}>
                {backdrop}
                <div className={cn(
                    "relative z-0 flex min-h-0 w-full flex-1 flex-col",
                    compactContent && "md:[zoom:90%] lg:[zoom:75%]",
                )}>{children}</div>
            </section>
        )
    }
};

export default PageSection;
