import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { services, localBusinessSchema, faqs } from "@/lib/site-data";
import { breadcrumbSchema, pageHead } from "@/lib/seo";

const service = services.find((s) => s.id === "commercial")!;

export const Route = createFileRoute("/services/commercial-electrical")({
  head: () => ({
    ...pageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: service.title,
          provider: localBusinessSchema(service.metaDescription),
          areaServed: "Swindon, Wiltshire, United Kingdom",
          description: service.metaDescription,
        }),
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
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Services", item: "/services" },
            { name: service.title, item: service.path },
          ]),
        ),
      },
    ],
  }),
  component: () => <ServicePage service={service} />,
});
