import { Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { business, services } from "@/lib/site-data";
import { contactConfig } from "@/lib/contact-config";
import { Container } from "./ui-bits";

const legal = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Cookie Policy", to: "/cookie-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-background py-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl">{business.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              NICEIC approved electrical practice. {business.tagline}. {business.area}.
            </p>
            <a
              href={business.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium hover:text-brand"
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden />
              {business.phone}
            </a>
          </div>

          <nav aria-label="Services">
            <h2 className="eyebrow text-muted-foreground">Services</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={s.path}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="eyebrow text-muted-foreground">Company</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/faqs"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/testimonials"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact &amp; quotes
                </Link>
              </li>
              {legal.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-muted-foreground">Find us</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={business.checkatrade}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Checkatrade
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  jselectricalswindon.co.uk
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
              {contactConfig.recipientEmail && (
                <li>
                  <a
                    href={`mailto:${contactConfig.recipientEmail}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {contactConfig.recipientEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>
            Serving Swindon &amp; Wiltshire since {business.established}. NICEIC Approved
            Contractor.
          </p>
        </div>
      </Container>
    </footer>
  );
}
