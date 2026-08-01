import { ShieldCheck } from "lucide-react";
import { accreditations, business, guarantees, trustPoints } from "@/lib/site-data";
import { Container, SectionHead } from "./ui-bits";

const marquee = [
  "NICEIC approved",
  "BPEC certified",
  "City & Guilds",
  "Buy with Confidence",
  "Checkatrade top rated",
  `Serving Wiltshire since ${business.established}`,
];

export function TrustMarquee() {
  return (
    <div
      aria-hidden
      className="mt-20 overflow-hidden border-y border-hairline bg-ink py-3.5 text-ink-foreground"
    >
      <div className="marquee-track flex w-max whitespace-nowrap">
        {[0, 1].map((n) => (
          <ul key={n} className="flex">
            {marquee.map((m) => (
              <li key={m} className="eyebrow flex items-center px-6 opacity-80">
                {m}
                <span className="ml-6 text-brand">◇</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Experience, completed work, accreditations and guarantees in one section. */
export function TrustSection() {
  return (
    <section id="trust" className="border-t border-hairline py-20 lg:py-28">
      <Container>
        <SectionHead
          eyebrow="Trust & credibility"
          title="Accredited, reviewed, and on the tools since 2007."
          lede="Every figure below comes from work completed across Swindon and Wiltshire — and every registration is verifiable on the awarding body's own register."
        />

        <dl className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((t) => (
            <div key={t.label} className="bg-background p-7">
              <dt className="eyebrow text-muted-foreground">{t.label}</dt>
              <dd>
                <span className="mt-3 block font-display text-4xl">{t.value}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  {t.body}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-16 text-2xl sm:text-3xl">Our guarantee</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {guarantees.map((g) => (
            <li key={g.title} className="flex gap-3 border-t border-hairline pt-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <div>
                <h4 className="font-display text-xl">{g.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {g.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Certifications() {
  return (
    <section
      id="accreditations"
      className="border-y border-hairline bg-surface py-16 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl sm:text-4xl">Memberships &amp; accreditations</h2>
          <p className="text-sm text-muted-foreground">
            All registrations verifiable on the bodies' own registers.
          </p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
          {accreditations.map((a) => (
            <li key={a.name}>
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col items-center justify-center gap-1.5 bg-background px-4 py-8 text-center transition-colors hover:bg-surface"
              >
                <span className="font-display text-xl leading-tight">{a.name}</span>
                <span className="eyebrow text-[0.625rem] text-muted-foreground">
                  {a.detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
