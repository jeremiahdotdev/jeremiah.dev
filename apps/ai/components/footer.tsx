export function Footer() {
  return (
    <footer className="pointer-events-none absolute right-0 bottom-0 left-0 z-1 flex items-center justify-between gap-4 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      <p className="m-0 text-xs text-app-footer">
        Protected by Cloudflare.
      </p>
      <a
        className="pointer-events-auto text-xs text-app-footer no-underline transition-colors hover:text-app-foreground focus-visible:text-app-foreground focus-visible:outline-none"
        href="https://jeremiah.dev"
        rel="noreferrer"
        target="_blank"
      >
        jeremiah.dev
      </a>
    </footer>
  );
}
