import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { business } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string | undefined;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto max-w-6xl px-5 lg:px-8", className)}>{children}</div>;
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lede,
  tone = "light",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  tone?: "light" | "dark";
  className?: string | undefined;
}) {
  const muted = tone === "dark" ? "text-ink-foreground/70" : "text-muted-foreground";
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", muted)}>
        {index && <span className="text-brand">{index}</span>}
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]">{title}</h2>
      {lede && <p className={cn("mt-4 text-base leading-relaxed", muted)}>{lede}</p>}
    </div>
  );
}

export function QuoteButton({ className }: { className?: string | undefined }) {
  return (
    <Link
      to="/contact"
      className={cn(
        "inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition-transform duration-200 hover:-translate-y-0.5",
        className,
      )}
    >
      Request a quote
      <ArrowUpRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

export function CallButton({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string | undefined;
}) {
  return (
    <a
      href={business.phoneHref}
      aria-label={`Call ${business.name} on ${business.phone}`}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border px-6 py-3.5 text-sm font-medium transition-colors",
        tone === "dark"
          ? "border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10"
          : "border-foreground/20 hover:bg-surface",
        className,
      )}
    >
      <Phone className="h-4 w-4 text-brand" aria-hidden />
      {business.phone}
    </a>
  );
}

/** Conversion band placed after major sections. */
export function CtaBand({
  title = "Ready to get it quoted?",
  body = "Quote within 24 hours. No call-centre — the electrician who picks up the phone is the one who'll walk your project.",
  tone = "light",
}: {
  title?: string;
  body?: string;
  tone?: "light" | "dark";
}) {
  return (
    <section
      aria-label="Request a quote"
      className={cn(
        "border-y border-hairline py-14",
        tone === "dark" ? "bg-ink text-ink-foreground" : "bg-surface",
      )}
    >
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl">{title}</h2>
          <p
            className={cn(
              "mt-2 text-sm leading-relaxed",
              tone === "dark" ? "text-ink-foreground/70" : "text-muted-foreground",
            )}
          >
            {body}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <QuoteButton
            className={tone === "dark" ? "bg-brand text-brand-foreground" : undefined}
          />
          <CallButton tone={tone} />
        </div>
      </Container>
    </section>
  );
}
