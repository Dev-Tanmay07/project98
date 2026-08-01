import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { PageHero } from "@/components/site/Breadcrumbs";
import { Certifications } from "@/components/site/Trust";
import { Contact } from "@/components/site/Contact";
import { Container, CtaBand } from "@/components/site/ui-bits";
import { localBusinessSchema, services } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

const title = "Electrical Services in Swindon & Wiltshire | J's Electrical Ltd";
const description =
  "Solar & battery storage, EV charger installation, rewires and consumer units, EICR inspection and testing, and commercial electrical work across Swindon and Wiltshire.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageHead({ title, description, path: "/services" }),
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
            { name: "Services", item: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <PageHero
          eyebrow="Our services"
          title="The work, catalogued."
          lede="Five practices, one team. We resist the urge to be everything to everyone — what we do, we do without compromise."
          crumbs={[{ name: "Services" }]}
        />

        <section className="py-14 lg:py-20">
          <Container>
            <div className="grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline lg:grid-cols-2">
              {services.map((s, i) => (
                <article
                  key={s.id}
                  className="group flex flex-col gap-5 bg-background p-7 transition-colors hover:bg-surface lg:p-10"
                >
                  <span className="eyebrow text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl lg:text-3xl">
                    <Link to={s.path} className="transition-colors hover:text-brand">
                      {s.title}
                    </Link>
                  </h2>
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

        <CtaBand
          title="Not sure which service you need?"
          body="Tell us what the property is doing and we'll tell you what it needs — in writing, within 24 hours."
        />
        <Certifications />
        <Contact index={undefined} />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
