import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/site-data";

const steps = [
  {
    n: "01",
    title: "You tell us the job",
    body: "Call or send the form. The electrician who picks up is the one who'll walk your project — no call-centre in between.",
  },
  {
    n: "02",
    title: "We visit and quote",
    body: "We look at the installation properly, then quote in writing. Quoted, not estimated — what we said it'd cost is what it costs.",
  },
  {
    n: "03",
    title: "We install",
    body: "Dust sheets down, floorboards lifted carefully, every breaker labelled. Work signed off to BS 7671.",
  },
  {
    n: "04",
    title: "Clean exit, certificate sent",
    body: "The carpet you had before we arrived, and the certificate in your inbox before we've left the street.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="text-brand">05</span> How we work
          </p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]">
            Four steps, no surprises.
          </h2>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="bg-background p-7">
              <span className="font-display text-4xl text-brand">{s.n}</span>
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-t border-hairline py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="text-brand">06</span> Frequently asked
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05]">
              The obvious questions.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              And a few that come up often enough they may as well be obvious.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-hairline">
                <AccordionTrigger className="text-left font-display text-lg hover:no-underline sm:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
