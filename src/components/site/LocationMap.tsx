import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/site-data";
import { contactConfig } from "@/lib/contact-config";

/** Map + click-to-call / click-to-email actions. */
export function LocationMap() {
  return (
    <div className="overflow-hidden rounded-sm border border-hairline bg-background">
      <iframe
        title={`Map of the area served by ${business.name} — ${business.area}`}
        src="https://www.google.com/maps?q=Swindon,+Wiltshire,+UK&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-64 w-full border-0 sm:h-72"
      />
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        <p className="flex items-start gap-3 text-sm text-muted-foreground sm:col-span-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
          {business.area} — serving Swindon and the surrounding Wiltshire towns since{" "}
          {business.established}.
        </p>
        <a
          href={business.phoneHref}
          aria-label={`Call ${business.name} on ${business.phone}`}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-ink px-4 py-3 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call {business.phone}
        </a>
        {contactConfig.recipientEmail ? (
          <a
            href={`mailto:${contactConfig.recipientEmail}`}
            aria-label={`Email ${business.name}`}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-hairline px-4 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            <Mail className="h-4 w-4 text-brand" aria-hidden />
            Email us
          </a>
        ) : (
          <a
            href={business.checkatrade}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-hairline px-4 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            Checkatrade reviews
          </a>
        )}
      </div>
    </div>
  );
}
