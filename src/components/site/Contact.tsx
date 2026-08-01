import { Clock, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/site-data";
import { ContactForm } from "./ContactForm";
import { LocationMap } from "./LocationMap";
import { Container, SectionHead } from "./ui-bits";

export function Contact({ index = "07" }: { index?: string | undefined }) {
  return (
    <section id="contact" className="bg-ink py-20 text-ink-foreground lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              index={index}
              eyebrow="Get in touch"
              title="Got a job in mind? Tell us."
              lede="Quote within 24 hours. No call-centre. The electrician who picks up the phone is the one who'll walk your project."
              tone="dark"
            />

            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                <a
                  href={business.phoneHref}
                  aria-label={`Call ${business.name} on ${business.phone}`}
                  className="text-lg transition-colors hover:text-brand"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-ink-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                {business.area} — serving Wiltshire since {business.established}
              </li>
              <li className="flex items-start gap-3 text-ink-foreground/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                Currently accepting bookings
              </li>
            </ul>

            <div className="mt-10">
              <LocationMap />
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
