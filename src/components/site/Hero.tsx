import { ArrowUpRight, Phone, Zap } from "lucide-react";
import heroImg from "@/assets/hero-consumer-unit.jpg";
import { business, services, stats } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-36">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="rise-in">
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-brand">
                <Zap className="h-3.5 w-3.5" aria-hidden />
                NICEIC approved
              </span>
              <span aria-hidden>◇</span>
              <span>{business.tagline}</span>
              <span aria-hidden>◇</span>
              <span>Est. {business.established}</span>
            </p>

            <h1 className="mt-6 text-[clamp(2.75rem,9vw,5.25rem)] leading-[0.95]">
              Wired with precision,
              <br className="hidden sm:block" />{" "}
              <span className="text-brand">finished with care.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {business.name} is an NICEIC approved electrical practice based in Swindon,
              serving Wiltshire since {business.established}. We design and install the
              systems your home or workshop runs on — quietly, neatly, and to the letter
              of the regs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition-transform hover:-translate-y-0.5"
              >
                Request a quote
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-foreground/20 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-surface"
              >
                <Phone className="h-4 w-4 text-brand" aria-hidden />
                {business.phone}
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl sm:text-3xl">
                      {s.value}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <img
              src={heroImg}
              alt="Electrician terminating and labelling circuits inside a newly fitted consumer unit"
              width={1600}
              height={1200}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-sm object-cover shadow-[0_30px_70px_-40px_oklch(0.19_0.01_60/0.6)]"
            />
            <p className="mt-3 text-xs text-muted-foreground">
              Currently accepting bookings across Swindon &amp; Wiltshire.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex h-full flex-col justify-between gap-6 bg-background p-5 transition-colors hover:bg-surface"
              >
                <span className="font-display text-xl">{s.title}</span>
                <span className="flex items-center justify-between text-xs text-muted-foreground">
                  {s.tags.slice(0, 2).join(" · ")}
                  <ArrowUpRight
                    className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
