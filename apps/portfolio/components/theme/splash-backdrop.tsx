export default function SplashBackdrop() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[var(--paper-base)] after:absolute after:inset-0 after:bg-[url(/paper-grain.svg)] after:opacity-[.18] after:mix-blend-screen dark:after:opacity-[.055] dark:after:mix-blend-normal" />
}
