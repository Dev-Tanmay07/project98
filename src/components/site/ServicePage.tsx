import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { Service } from "@/lib/site-data";
import { accreditations, business, reviews } from "@/lib/site-data";
import { SiteNav } from "./SiteNav";
import { Footer } from "./Footer";
import { StickyQuote } from "./StickyQuote";
import { Contact } from "./Contact";
import { Gallery, galleryItems } from "./Gallery";
import { CallButton, Container, CtaBand, QuoteButton } from "./ui-bits";

export function ServicePage({ service }: { service: Service }) {
  const related = galleryItems.filter((g) => g.category === service.title);
  const others = [
    ...accreditations.filter((a) => a.name === "NICEIC" || a.name === "Checkatrade"),
  ];

  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="pt-28 lg:pt-36">
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <li>
                  <Link to="/" className="hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link to="/" hash="services" className="hover:text-foreground">
                    Services
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-foreground">
                  {service.title}
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div className="rise-in">
                <p className="eyebrow text-brand">{service.title}</p>
                <h1 className="mt-4 text-[clamp(2.25rem,7vw,4rem)] leading-[1]">
                  {service.heading}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {service.intro}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <QuoteButton />
                  <CallButton />
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-sm border border-hairline px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {related[0] && (
                <img
                  src={related[0].src}
                  alt={related[0].alt}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-sm object-cover shadow-[0_30px_70px_-40px_oklch(0.19_0.01_60/0.6)]"
                />
              )}
            </div>
          </Container>
        </section>

        <section className="py-20 lg:py-24">
          <Container>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1]">
              What's included
            </h2>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item.title} className="bg-background p-7 lg:p-9">
                  <Check className="h-4 w-4 text-brand" aria-hidden />
                  <h3 className="mt-3 font-display text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span>Verified credentials:</span>
              {others.map((a) => (
                <a
                  key={a.name}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {a.name} — {a.detail}
                </a>
              ))}
            </div>
          </Container>
        </section>

        <CtaBand
          title={`Need ${service.title.toLowerCase()} in ${business.area}?`}
          body="Written quote within 24 hours, and the electrician who quotes it is the one who does the work."
        />

        {related.length > 0 && (
          <Gallery
            items={related}
            eyebrow="Recent work"
            heading={`${service.title} we've completed`}
            lede={`Recent ${service.title.toLowerCase()} jobs across Swindon and Wiltshire.`}
            index={undefined}
          />
        )}

        <section className="border-t border-hairline bg-surface py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl sm:text-3xl">What customers say</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {reviews.slice(0, 3).map((r) => (
                <li
                  key={r.quote}
                  className="rounded-sm border border-hairline bg-background p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-muted-foreground">
                    “{r.quote}”
                  </blockquote>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {r.author} · {r.place}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <Contact index={undefined} />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
