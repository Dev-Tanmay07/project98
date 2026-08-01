import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { PageHero } from "@/components/site/Breadcrumbs";
import { Faq, Process } from "@/components/site/ProcessFaq";
import { Contact } from "@/components/site/Contact";
import { CtaBand } from "@/components/site/ui-bits";
import { faqs, localBusinessSchema } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";

const title = "Electrician FAQs — Inspection, Testing & Callouts | J's Electrical Ltd";
const description =
  "Common questions about electrical inspection and testing, EICR frequency, what happens after an inspection, and emergency callouts in Swindon and Wiltshire.";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    ...pageHead({ title, description, path: "/faqs" }),
    scripts: [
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
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema(description)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "FAQs", item: "/faqs" },
          ]),
        ),
      },
    ],
  }),
  component: FaqsPage,
});

function FaqsPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <PageHero
          eyebrow="FAQs"
          title="Questions we're asked most weeks."
          lede="If yours isn't here, call and you'll speak to the electrician directly."
          crumbs={[{ name: "FAQs" }]}
        />
        <Faq />
        <Process />
        <CtaBand
          title="Still got a question?"
          body="Ask it directly — no call-centre, no sales script, no obligation."
          tone="dark"
        />
        <Contact index={undefined} />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
