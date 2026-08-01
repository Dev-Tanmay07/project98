/**
 * Contact form configuration.
 *
 * Everything about *where* enquiries go lives here. The form logic in
 * `src/components/site/ContactForm.tsx` never needs editing to change the
 * recipient or the delivery provider.
 *
 * ── How to change the recipient ────────────────────────────────────────────
 * 1. `RECIPIENT_EMAIL` below is the single source of truth for the address
 *    enquiries are delivered to. Set it to the project owner's email during
 *    preview, then swap it for the client's official business email once the
 *    project is approved. Nothing else needs to change.
 * 2. With `provider: "netlify"`, also add the same address in Netlify under
 *    Site configuration → Forms → Form notifications → Email notification.
 *    (Netlify sends the notification; this value is submitted with the form
 *    as `_recipient` so the address is recorded on every enquiry too.)
 * 3. To use Formspree instead, set `provider: "formspree"` and paste the
 *    endpoint. No other change is required.
 */

export const RECIPIENT_EMAIL = "";

export const contactConfig = {
  /** "netlify" (default) or "formspree". */
  provider: "netlify" as "netlify" | "formspree",

  /** Address enquiries are delivered to. Change here and nowhere else. */
  recipientEmail: RECIPIENT_EMAIL,

  /** Netlify form name — must match the name in public/__forms.html. */
  netlifyFormName: "enquiry",

  /** Netlify accepts encoded form posts at the site root. */
  netlifyAction: "/",

  /** Only used when provider === "formspree". e.g. https://formspree.io/f/xxxxxxxx */
  formspreeEndpoint: "",

  /** Honeypot field name. Declared on the form via data-netlify-honeypot. */
  honeypotField: "company-website",
} as const;

export const messages = {
  success:
    "Thank you for contacting us. Your enquiry has been received and we will get back to you as soon as possible.",
  error:
    "Something went wrong while sending your enquiry. Please try again or call us directly.",
} as const;
