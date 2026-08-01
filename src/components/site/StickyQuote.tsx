import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { business } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Sticky conversion bar — appears once the visitor has scrolled past the hero. */
export function StickyQuote() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-background/95 p-3 backdrop-blur-md transition-transform duration-300 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:rounded-sm sm:border sm:p-2 sm:shadow-[0_20px_50px_-30px_oklch(0.19_0.01_60/0.8)]",
        show ? "translate-y-0" : "translate-y-[130%]",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-2">
        <a
          href={business.phoneHref}
          aria-label={`Call ${business.name} on ${business.phone}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-hairline px-4 text-sm font-medium transition-colors hover:bg-surface sm:flex-none"
        >
          <Phone className="h-4 w-4 text-brand" aria-hidden />
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">{business.phone}</span>
        </a>
        <Link
          to="/contact"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-ink px-5 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90 sm:flex-none"
        >
          Request a quote
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
