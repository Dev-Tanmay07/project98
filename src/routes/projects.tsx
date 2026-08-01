import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { StickyQuote } from "@/components/site/StickyQuote";
import { PageHero } from "@/components/site/Breadcrumbs";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { CtaBand } from "@/components/site/ui-bits";
import { localBusinessSchema } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";

const title = "Recent Projects & Gallery — Electricians in Swindon | J's Electrical Ltd";
const description =
  "Recent electrical work across Swindon and Wiltshire: solar PV arrays, home EV charge points, full rewires, consumer unit upgrades and EICR testing.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    ...pageHead({ title, description, path: "/projects" }),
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
            { name: "Projects", item: "/projects" },
          ]),
        ),
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <PageHero
          eyebrow="Recent work"
          title="The kind of jobs we take on."
          lede="Solar, storage, charge points, rewires and reports — across Swindon and the surrounding Wiltshire towns."
          crumbs={[{ name: "Projects" }]}
        />
        <Gallery
          index={undefined}
          eyebrow="Project gallery"
          heading="Filter by the work you need."
          lede="Select a category to see the relevant installations, then open any image full-screen."
        />
        <CtaBand
          title="Want your job on this list?"
          body="Solar, storage, charge points, rewires and reports across Swindon and Wiltshire."
          tone="dark"
        />
        <Contact index={undefined} />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
