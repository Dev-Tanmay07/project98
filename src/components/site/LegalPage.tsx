import { SiteNav } from "./SiteNav";
import { Footer } from "./Footer";
import { StickyQuote } from "./StickyQuote";
import { Container } from "./ui-bits";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="pt-28 lg:pt-36">
          <Container>
            <h1 className="max-w-3xl text-[clamp(2rem,6vw,3.25rem)] leading-[1.05]">
              {title}
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p>
          </Container>
        </section>
        <section className="py-14 lg:py-20">
          <Container>
            <div className="legal-prose max-w-3xl">{children}</div>
          </Container>
        </section>
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
