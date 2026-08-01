import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { PageHero } from "@/components/site/Breadcrumbs";
import { Reviews } from "@/components/site/Showcase";
import { Certifications } from "@/components/site/Trust";
import { Contact } from "@/components/site/Contact";
import { CtaBand } from "@/components/site/ui-bits";
import { localBusinessSchema } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";

const title = "Customer Reviews — J's Electrical Ltd, Swindon";
const description =
  "Checkatrade-verified reviews for J's Electrical Ltd, NICEIC approved electricians in Swindon and Wiltshire. Read what customers across SN postcodes say about our work.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    ...pageHead({ title, description, path: "/testimonials" }),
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
            { name: "Testimonials", item: "/testimonials" },
          ]),
        ),
      },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <PageHero
          eyebrow="Testimonials"
          title="The neighbours had things to say."
          lede="Every review below is a verified Checkatrade customer review. Nothing here is written by us."
          crumbs={[{ name: "Testimonials" }]}
        />
        <Reviews />
        <Certifications />
        <CtaBand
          title="Join them."
          body="Written quote within 24 hours, and the electrician who quotes it is the one who does the work."
        />
        <Contact index={undefined} />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
