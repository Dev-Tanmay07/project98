import { useId, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { contactConfig, messages } from "@/lib/contact-config";
import { business, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", service: "", message: "" };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[0-9+()\s-]{9,20}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!phonePattern.test(v.phone.trim()))
    e.phone = "Please enter a phone number we can reach you on.";
  if (!emailPattern.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.service) e.service = "Please choose the service you need.";
  if (v.message.trim().length < 10)
    e.message = "Please tell us a little about the job (10 characters or more).";
  return e;
}

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k] ?? "")}`)
    .join("&");
}

export function ContactForm({ className }: { className?: string | undefined }) {
  const uid = useId();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const field = (k: keyof Values) => `${uid}-${k}`;

  const set = (k: keyof Values, value: string) => {
    setValues((prev) => ({ ...prev, [k]: value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    // Honeypot: silently accept and discard bot submissions.
    const honeypot = new FormData(form).get(contactConfig.honeypotField);
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      setStatus("success");
      return;
    }

    setStatus("loading");
    const submittedAt = new Date().toLocaleString("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Europe/London",
    });

    const payload: Record<string, string> = {
      ...values,
      subject: `Website enquiry — ${values.service}`,
      submittedAt,
      _recipient: contactConfig.recipientEmail,
      page: typeof window === "undefined" ? "" : window.location.pathname,
    };

    try {
      if (contactConfig.provider === "formspree") {
        if (!contactConfig.formspreeEndpoint) throw new Error("No Formspree endpoint set");
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      } else {
        const res = await fetch(contactConfig.netlifyAction, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encode({ "form-name": contactConfig.netlifyFormName, ...payload }),
        });
        if (!res.ok) throw new Error(`Netlify Forms responded ${res.status}`);
      }
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "rounded-sm bg-background p-8 text-foreground sm:p-10",
          className,
        )}
      >
        <CheckCircle2 className="h-8 w-8 text-brand" aria-hidden />
        <h3 className="mt-4 text-2xl">Enquiry received</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {messages.success}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          In a hurry?{" "}
          <a href={business.phoneHref} className="font-medium text-foreground underline">
            Call {business.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center rounded-sm border border-hairline px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      name={contactConfig.netlifyFormName}
      method="POST"
      action={contactConfig.netlifyAction}
      data-netlify="true"
      data-netlify-honeypot={contactConfig.honeypotField}
      onSubmit={onSubmit}
      noValidate
      aria-describedby={`${uid}-formstatus`}
      className={cn("rounded-sm bg-background p-6 text-foreground sm:p-8", className)}
    >
      <input type="hidden" name="form-name" value={contactConfig.netlifyFormName} />
      <input type="hidden" name="submittedAt" value="" readOnly />
      <input type="hidden" name="_recipient" value={contactConfig.recipientEmail} readOnly />

      {/* Honeypot — hidden from users, visible to bots. */}
      <p className="hidden" aria-hidden>
        <label>
          Do not fill this in
          <input
            type="text"
            name={contactConfig.honeypotField}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={field("name")}
          name="name"
          label="Your name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(v) => set("name", v)}
        />
        <Field
          id={field("phone")}
          name="phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => set("phone", v)}
        />
        <div className="sm:col-span-2">
          <Field
            id={field("email")}
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            error={errors.email}
            onChange={(v) => set("email", v)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={field("service")} className="eyebrow text-muted-foreground">
            Service required
          </label>
          <select
            id={field("service")}
            name="service"
            value={values.service}
            aria-invalid={errors.service ? "true" : "false"}
            aria-describedby={errors.service ? `${field("service")}-error` : undefined}
            onChange={(e) => set("service", e.target.value)}
            className={inputClass(!!errors.service)}
          >
            <option value="">Please choose…</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
          <FieldError id={`${field("service")}-error`} message={errors.service} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={field("message")} className="eyebrow text-muted-foreground">
            About the job
          </label>
          <textarea
            id={field("message")}
            name="message"
            rows={4}
            value={values.message}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? `${field("message")}-error` : undefined}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Property type, postcode, and what you'd like doing."
            className={inputClass(!!errors.message)}
          />
          <FieldError id={`${field("message")}-error`} message={errors.message} />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending your enquiry…
          </>
        ) : (
          <>
            Request a free quote
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </>
        )}
      </button>

      <div id={`${uid}-formstatus`} aria-live="polite" className="mt-3">
        {status === "error" ? (
          <p className="flex items-start gap-2 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              {messages.error}{" "}
              <a href={business.phoneHref} className="font-medium underline">
                {business.phone}
              </a>
            </span>
          </p>
        ) : (
          <p className="text-center text-xs text-muted-foreground">
            We reply within 24 hours. No obligation, no hard sell.
          </p>
        )}
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "mt-2 w-full rounded-sm border bg-background px-3 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/40",
    invalid ? "border-destructive" : "border-hairline",
  );
}

function FieldError({ id, message }: { id: string; message?: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  value,
  error,
  onChange,
  autoComplete,
  inputMode,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  value: string;
  error?: string | undefined;
  onChange: (value: string) => void;
  autoComplete?: string | undefined;
  inputMode?: "tel" | "email" | undefined;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass(!!error)}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
