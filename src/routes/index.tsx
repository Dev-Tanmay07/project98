import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Hero } from "@/components/site/Hero";
import { TrustMarquee, Certifications, TrustSection } from "@/components/site/Trust";
import { About, Services, WhyUs } from "@/components/site/Sections";
import { Gallery } from "@/components/site/Gallery";
import { Reviews } from "@/components/site/Showcase";
import { Process, Faq } from "@/components/site/ProcessFaq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { CtaBand } from "@/components/site/ui-bits";
import { faqs, localBusinessSchema } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";

const title = "J's Electrical Ltd — NICEIC Approved Electricians in Swindon";
const description =
  "NICEIC approved electricians in Swindon, Wiltshire since 2007. Solar & battery storage, EV charging, rewires, EICR inspection and testing. Free quote within 24 hours.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({ title, description, path: "/" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema(description)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <TrustMarquee />
        <About />
        <Services />
        <CtaBand
          title="Not sure which service you need?"
          body="Tell us what the property is doing and we'll tell you what it needs — in writing, within 24 hours."
        />
        <WhyUs />
        <TrustSection />
        <Certifications />
        <Gallery />
        <CtaBand
          title="Want your job on this list?"
          body="Solar, storage, charge points, rewires and reports across Swindon and Wiltshire."
          tone="dark"
        />
        <Reviews />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
