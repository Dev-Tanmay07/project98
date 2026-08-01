import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import solar from "@/assets/project-solar.jpg";
import ev from "@/assets/project-ev.jpg";
import rewire from "@/assets/project-rewire.jpg";
import eicr from "@/assets/project-eicr.jpg";
import hero from "@/assets/hero-consumer-unit.jpg";
import { Container, SectionHead } from "./ui-bits";
import { cn } from "@/lib/utils";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
  wide?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    src: solar,
    alt: "Roof-mounted solar PV array installed on a Wiltshire stone house",
    title: "Solar PV array",
    category: "Solar & Battery Storage",
    wide: true,
  },
  {
    src: ev,
    alt: "Home EV charge point mounted beside a driveway with the cable neatly coiled",
    title: "Home charge point",
    category: "EV Charger Installation",
  },
  {
    src: rewire,
    alt: "Room mid-rewire with dust sheets down and cabling run neatly between joists",
    title: "Full house rewire",
    category: "Electrical Services",
  },
  {
    src: eicr,
    alt: "Electrician testing a distribution board while completing an EICR report",
    title: "EICR & testing",
    category: "Inspection & Testing (EICR)",
    wide: true,
  },
  {
    src: hero,
    alt: "Newly fitted consumer unit with every circuit terminated and labelled",
    title: "Consumer unit upgrade",
    category: "Electrical Services",
    wide: true,
  },
];

export function Gallery({
  items = galleryItems,
  heading = "The kind of jobs we take on.",
  eyebrow = "Recent work",
  index = "03",
  lede = "Solar, storage, charge points, rewires and reports — across Swindon and the surrounding Wiltshire towns.",
}: {
  items?: GalleryItem[];
  heading?: string;
  eyebrow?: string;
  index?: string | undefined;
  lede?: string;
}) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const current = lightbox === null ? null : visible[lightbox];

  return (
    <section id="projects" className="py-20 lg:py-28">
      <Container>
        <SectionHead index={index} eyebrow={eyebrow} title={heading} lede={lede} />

        {categories.length > 2 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => {
                  setActive(c);
                  setLightbox(null);
                }}
                className={cn(
                  "rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors",
                  active === c
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-hairline text-muted-foreground hover:bg-surface hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <ul className="mt-8 grid gap-4 sm:grid-cols-6">
          {visible.map((p, i) => (
            <li
              key={p.title}
              className={cn(
                "group relative overflow-hidden rounded-sm",
                p.wide ? "sm:col-span-4" : "sm:col-span-2",
              )}
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`View larger image: ${p.title} — ${p.alt}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-14 text-ink-foreground">
                  <span>
                    <span className="eyebrow block text-[0.625rem] text-brand">
                      {p.category}
                    </span>
                    <span className="mt-1 block font-display text-xl">{p.title}</span>
                  </span>
                  <Expand
                    className="mb-1 h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            autoFocus
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          {visible.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </>
          )}
          <figure
            className="max-h-full w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.alt}
              width={1200}
              height={900}
              className="max-h-[75vh] w-full rounded-sm object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-ink-foreground/80">
              <span className="font-display text-lg text-ink-foreground">
                {current.title}
              </span>{" "}
              — {current.category}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
