import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { business, houseRules, services } from "@/lib/site-data";
import { Container, SectionHead } from "./ui-bits";

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHead
            eyebrow="Our practice"
            title="A small workshop with serious instruments."
          />
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground lg:pt-14">
            <p>
              Since {business.established}, we've quietly rewired homes from Cirencester to
              Calne, fitted solar arrays that pay back within the decade, and signed off
              EICR reports landlords actually trust.
            </p>
            <p>
              The trade isn't complicated when it's done properly. We turn up when we say.
              We protect carpets. We label every breaker. We leave the consumer unit looking
              like a thing you would happily show a building inspector — because we
              regularly do. NICEIC approved, BPEC certified, City &amp; Guilds qualified,
              and top-rated on Checkatrade® for the seventh consecutive year.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              Brief us on your project
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="border-t border-hairline py-20 lg:py-28">
      <Container>
        <SectionHead
          index="01"
          eyebrow="Our services"
          title="The work, catalogued."
          lede="Five practices, one team. We resist the urge to be everything to everyone — what we do, we do without compromise."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline lg:grid-cols-2">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="group flex flex-col gap-5 bg-background p-7 transition-colors hover:bg-surface lg:p-10"
            >
              <span className="eyebrow text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl lg:text-3xl">
                <Link
                  to={s.path}
                  className="transition-colors after:absolute hover:text-brand"
                >
                  {s.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                {s.blurb}
              </p>
              <ul className="flex flex-wrap gap-2 pt-2">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-hairline px-3 py-1 text-xs text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                to={s.path}
                className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium transition-colors hover:text-brand"
              >
                {s.title} in Swindon
                <ArrowUpRight
                  className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why" className="bg-ink py-20 text-ink-foreground lg:py-28">
      <Container>
        <SectionHead
          index="02"
          eyebrow="Why choose us"
          title="Six house rules we don't break."
          lede="The boring stuff that separates a good electrician from one you call again."
          tone="dark"
        />

        <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {houseRules.map((r) => (
            <li key={r.title} className="border-t border-ink-foreground/15 pt-5">
              <Check className="h-4 w-4 text-brand" aria-hidden />
              <h3 className="mt-3 text-xl">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">{r.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
