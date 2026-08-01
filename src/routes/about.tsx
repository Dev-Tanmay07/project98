import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { PageHero } from "@/components/site/Breadcrumbs";
import { WhyUs } from "@/components/site/Sections";
import { Certifications, TrustSection } from "@/components/site/Trust";
import { Process } from "@/components/site/ProcessFaq";
import { Container, CtaBand } from "@/components/site/ui-bits";
import { business, guarantees, localBusinessSchema, services } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

const title = "About J's Electrical Ltd — NICEIC Electricians in Swindon";
const description =
  "J's Electrical Ltd has worked across Swindon and Wiltshire since 2007. NICEIC approved, BPEC certified, City & Guilds qualified and top-rated on Checkatrade.";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({ title, description, path: "/about" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema(description)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "About", item: "/about" },
          ]),
        ),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <PageHero
          eyebrow="About us"
          title="A small workshop with serious instruments."
          lede={`Working across ${business.area} since ${business.established} — domestic, commercial and renewable electrical work, quoted in writing and signed off to BS 7671.`}
          crumbs={[{ name: "About" }]}
        />

        <section className="py-16 lg:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1]">
                How we work
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  Since {business.established}, we've quietly rewired homes from Cirencester
                  to Calne, fitted solar arrays that pay back within the decade, and signed
                  off EICR reports landlords actually trust.
                </p>
                <p>
                  The trade isn't complicated when it's done properly. We turn up when we
                  say. We protect carpets. We label every breaker. We leave the consumer
                  unit looking like a thing you would happily show a building inspector —
                  because we regularly do. NICEIC approved, BPEC certified, City &amp;
                  Guilds qualified, and top-rated on Checkatrade® for the seventh
                  consecutive year.
                </p>
                <p>
                  You'll speak to the electrician directly, not a call-centre. The person
                  who quotes your job is the person who does it.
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

            <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2">
              {guarantees.map((g) => (
                <li key={g.title} className="bg-background p-7 lg:p-9">
                  <h3 className="font-display text-xl">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {g.body}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <TrustSection />
        <WhyUs />
        <Process />
        <Certifications />

        <section className="border-t border-hairline py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl sm:text-3xl">What we do</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={s.path}
                    className="group flex h-full flex-col rounded-sm border border-hairline p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_24px_60px_-45px_oklch(0.19_0.01_60/0.9)]"
                  >
                    <span className="font-display text-xl">{s.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.blurb}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <CtaBand
          title="Ready to talk it through?"
          body="Written quote within 24 hours, from the electrician who'll do the work."
          tone="dark"
        />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
