import { Star } from "lucide-react";
import { business, reviews } from "@/lib/site-data";
import { Container } from "./ui-bits";

export function Reviews() {
  return (
    <section id="reviews" className="border-y border-hairline bg-surface py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="text-brand">04</span> Checkatrade-verified reviews
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]">
              The neighbours had things to say.
            </h2>
          </div>
          <a
            href={business.checkatrade}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 border-b border-foreground/30 pb-1 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
          >
            Read all on Checkatrade
          </a>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <li
              key={i}
              className="flex flex-col rounded-sm border border-hairline bg-background p-6"
            >
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-brand text-brand" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">
                “{r.quote}”
              </blockquote>
              <p className="mt-5 pt-4 text-xs text-muted-foreground border-t border-hairline">
                {r.author} · {r.place}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
