import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { ContactForm } from "@/components/site/ContactForm";
import { LocationMap } from "@/components/site/LocationMap";
import { Certifications } from "@/components/site/Trust";
import { Container } from "@/components/site/ui-bits";
import { business, localBusinessSchema } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";
import { Clock, Phone } from "lucide-react";

const title = "Contact J's Electrical Ltd — Electricians in Swindon";
const description =
  "Request a free quote from J's Electrical Ltd, NICEIC approved electricians in Swindon and Wiltshire. Call +44 7883 307 308 or send an enquiry — reply within 24 hours.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageHead({ title, description, path: "/contact" }),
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
            { name: "Contact", item: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="pt-28 lg:pt-36">
          <Container>
            <p className="eyebrow text-brand">Contact</p>
            <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,7vw,4rem)] leading-[1]">
              Tell us about the job. We'll quote it in writing.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Quote within 24 hours. No call-centre — the electrician who picks up the
              phone is the one who'll walk your project.
            </p>
          </Container>
        </section>

        <section className="py-14 lg:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <h2 className="text-2xl sm:text-3xl">Speak to us directly</h2>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    <a
                      href={business.phoneHref}
                      aria-label={`Call ${business.name} on ${business.phone}`}
                      className="text-lg transition-colors hover:text-brand"
                    >
                      {business.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    Currently accepting bookings across {business.area}.
                  </li>
                </ul>
                <div className="mt-8">
                  <LocationMap />
                </div>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl">Request a free quote</h2>
                <ContactForm className="mt-6 border border-hairline" />
              </div>
            </div>
          </Container>
        </section>

        <Certifications />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
