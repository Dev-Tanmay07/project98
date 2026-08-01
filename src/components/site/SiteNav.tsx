import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { business, navLinks, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-hairline bg-background/90 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-ink-foreground"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 lg:px-8"
      >
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-ink font-display text-base text-ink-foreground"
          >
            J's
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-none">
              {business.name}
            </span>
            <span className="eyebrow block truncate text-[0.625rem] text-muted-foreground">
              NICEIC approved · {business.area}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            <li ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm px-3 py-2 text-sm transition-colors hover:text-foreground",
                  pathname.startsWith("/services")
                    ? "font-medium text-foreground"
                    : "text-muted-foreground",
                )}
              >
                Services
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    servicesOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
              {servicesOpen && (
                <ul className="absolute left-0 top-full mt-2 w-72 origin-top rounded-sm border border-hairline bg-background p-1.5 shadow-[0_24px_60px_-40px_oklch(0.19_0.01_60/0.8)] animate-in fade-in slide-in-from-top-1 duration-200">
                  <li>
                    <Link
                      to="/services"
                      className="block rounded-sm px-3 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
                      activeOptions={{ exact: true }}
                      activeProps={{ className: "bg-surface" }}
                    >
                      All services
                    </Link>
                  </li>
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={s.path}
                        className="block rounded-sm px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                        activeProps={{ className: "bg-surface font-medium text-foreground" }}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

            </li>
            {navLinks
              .filter((l) => l.label !== "Services")
              .map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    activeProps={{ className: "text-foreground font-medium" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
          </ul>


          <Link
            to="/contact"
            className="ml-2 hidden items-center rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Request a quote
          </Link>
          <a
            href={business.phoneHref}
            aria-label={`Call ${business.name} on ${business.phone}`}
            className="inline-flex items-center gap-2 rounded-sm border border-hairline px-3 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden />
            <span className="hidden md:inline">{business.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-background lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            <li className="border-b border-hairline">
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium"
                activeProps={{ className: "text-brand" }}
              >
                All services
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.id} className="border-b border-hairline">
                <Link
                  to={s.path}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 pl-4 text-base text-muted-foreground"
                  activeProps={{ className: "text-foreground font-medium" }}
                >
                  {s.title}
                </Link>
              </li>
            ))}
            {navLinks
              .filter((l) => l.label !== "Services")
              .map((l) => (
                <li key={l.to} className="border-b border-hairline last:border-b-0">
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-base"
                    activeProps={{ className: "text-brand font-medium" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
          </ul>

        </div>
      )}
    </header>
  );
}
