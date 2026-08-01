import { Link } from "@tanstack/react-router";
import { Container } from "./ui-bits";

export type Crumb = { name: string; to?: string; hash?: string };

/** Accessible breadcrumb trail used on every internal page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <li>
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
        </li>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.name} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {last || !c.to ? (
                <span aria-current="page" className="text-foreground">
                  {c.name}
                </span>
              ) : (
                <Link to={c.to} className="transition-colors hover:text-foreground">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Page hero used by the non-service internal pages, so spacing stays consistent. */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="pt-28 lg:pt-36">
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className="rise-in mt-8">
          <p className="eyebrow text-brand">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,7vw,4rem)] leading-[1]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lede}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
