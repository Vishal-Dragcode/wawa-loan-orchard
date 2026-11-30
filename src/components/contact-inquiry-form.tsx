import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, RotateCcw, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loanProducts } from "@/data/wawa-finance-data";

const inquiryTopics = [
  ...loanProducts.map((product) => product.name),
  "Credit score readiness",
  "General advisory question",
];

const preferredSlots = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 5:00 PM)",
  "Evening (5:00 PM – 8:00 PM)",
];

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  preferredSlot: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  topic: inquiryTopics[0] ?? "Home loan",
  preferredSlot: preferredSlots[0] ?? "Morning (10:00 AM – 1:00 PM)",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateInquiry(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (values.phone.trim() && (digits.length < 10 || digits.length > 15)) {
    errors.phone = "Please enter a valid 10–15 digit phone number or leave it blank.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please add a short note (at least 10 characters) about your question.";
  }
  return errors;
}

function buildReferenceId(name: string): string {
  const seed = Array.from(name.trim()).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const code = 1000 + ((seed * 37 + new Date().getMinutes() * 13) % 9000);
  return `WF-${code}`;
}

/** Privacy-safe Contact Us inquiry form collecting only general contact & topic details. */
export function ContactInquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateInquiry(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRef(buildReferenceId(values.fullName));
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmittedRef(null);
  }

  const whatsappSummaryHref = `https://wa.me/?text=${encodeURIComponent(
    `Hi Wawa Finance (${submittedRef ?? "Inquiry"}), my name is ${values.fullName.trim()}. Topic: ${values.topic}. Preferred slot: ${values.preferredSlot}. Note: ${values.message.trim()}`,
  )}`;

  if (submittedRef) {
    return (
      <div
        aria-live="polite"
        className="ui-enter rounded-2xl border border-accent/35 bg-card p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col items-start gap-4">
          <span className="ui-pop-bounce grid size-12 place-items-center rounded-2xl bg-[#25D366]/12 text-[#169c49]">
            <CheckCircle2 aria-hidden="true" className="size-7" />
          </span>

          <div>
            <span className="inline-flex rounded-full bg-brand-tint px-3 py-1 text-xs font-bold tracking-wider uppercase text-primary">
              Reference {submittedRef}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-primary">
              Thank you, {values.fullName.trim()}. Your inquiry note is ready.
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              We have prepared your topic summary locally without collecting personal financial
              documents. You can share it directly on WhatsApp or review your numbers in the
              calculators anytime.
            </p>
          </div>

          <dl className="grid w-full gap-2.5 rounded-xl border border-border bg-muted/45 p-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-muted-foreground">Reply Email</dt>
              <dd className="mt-0.5 font-bold text-foreground">{values.email.trim()}</dd>
            </div>
            <div>
              <dt className="font-semibold text-muted-foreground">Loan Topic</dt>
              <dd className="mt-0.5 font-bold text-foreground">{values.topic}</dd>
            </div>
            <div>
              <dt className="font-semibold text-muted-foreground">Preferred Slot</dt>
              <dd className="mt-0.5 font-bold text-foreground">{values.preferredSlot}</dd>
            </div>
            {values.phone.trim() ? (
              <div>
                <dt className="font-semibold text-muted-foreground">Phone</dt>
                <dd className="mt-0.5 font-bold text-foreground">{values.phone.trim()}</dd>
              </div>
            ) : null}
          </dl>

          <div className="flex w-full flex-wrap items-center gap-3 pt-1">
            <a
              className="ui-btn-bounce inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-white shadow-sm hover:bg-[#1ebe5b]"
              href={whatsappSummaryHref}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              <span>Send via WhatsApp</span>
            </a>

            <Button
              className="ui-btn-bounce h-11 rounded-full border-border px-5 text-sm font-semibold"
              onClick={handleReset}
              type="button"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              <span>Send another inquiry</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      aria-label="Contact Wawa Finance form"
      className="ui-card-bounce rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="flex items-center gap-3 border-b border-border pb-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-accent">
          <Mail aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-wider uppercase text-accent">Contact Us</p>
          <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
            Ask a loan planning question
          </h2>
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-foreground" htmlFor="contact-full-name">
              Full name <span className="text-accent">*</span>
            </label>
            <Input
              aria-describedby={errors.fullName ? "contact-full-name-error" : undefined}
              aria-invalid={Boolean(errors.fullName)}
              className="h-11 rounded-xl border-border bg-background"
              id="contact-full-name"
              onChange={(event) => updateField("fullName", event.currentTarget.value)}
              placeholder="e.g., Aarav Sharma"
              required
              type="text"
              value={values.fullName}
            />
            {errors.fullName ? (
              <p className="text-xs font-medium text-destructive" id="contact-full-name-error">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-foreground" htmlFor="contact-email">
              Email address <span className="text-accent">*</span>
            </label>
            <Input
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
              className="h-11 rounded-xl border-border bg-background"
              id="contact-email"
              onChange={(event) => updateField("email", event.currentTarget.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={values.email}
            />
            {errors.email ? (
              <p className="text-xs font-medium text-destructive" id="contact-email-error">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-foreground" htmlFor="contact-phone">
              Phone / WhatsApp (optional)
            </label>
            <Input
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              aria-invalid={Boolean(errors.phone)}
              className="h-11 rounded-xl border-border bg-background tabular-nums"
              id="contact-phone"
              onChange={(event) => updateField("phone", event.currentTarget.value)}
              placeholder="+91 98XXX XXXXX"
              type="tel"
              value={values.phone}
            />
            {errors.phone ? (
              <p className="text-xs font-medium text-destructive" id="contact-phone-error">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <label className="text-sm font-semibold text-foreground" htmlFor="contact-topic">
              Loan topic
            </label>
            <Select onValueChange={(next) => updateField("topic", next)} value={values.topic}>
              <SelectTrigger
                aria-label="Loan topic"
                className="h-11 rounded-xl border-border bg-background"
                id="contact-topic"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {inquiryTopics.map((topic) => (
                  <SelectItem key={topic} value={topic}>
                    {topic}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-semibold text-foreground" htmlFor="contact-slot">
            Preferred guidance window
          </label>
          <Select
            onValueChange={(next) => updateField("preferredSlot", next)}
            value={values.preferredSlot}
          >
            <SelectTrigger
              aria-label="Preferred guidance window"
              className="h-11 rounded-xl border-border bg-background"
              id="contact-slot"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {preferredSlots.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-semibold text-foreground" htmlFor="contact-message">
            Your question <span className="text-accent">*</span>
          </label>
          <textarea
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            aria-invalid={Boolean(errors.message)}
            className="min-h-28 w-full resize-y rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
            id="contact-message"
            onChange={(event) => updateField("message", event.currentTarget.value)}
            placeholder="Share what loan type or comparison question you'd like help preparing for—please avoid sharing sensitive IDs or account numbers."
            required
            rows={4}
            value={values.message}
          />
          {errors.message ? (
            <p className="text-xs font-medium text-destructive" id="contact-message-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            Privacy-first: no PAN, Aadhaar, or bank data requested.
          </p>
          <Button
            className="wawa-gradient wawa-gradient-hover ui-btn-bounce h-11 rounded-full border-0 px-7 text-sm font-bold text-white shadow-md"
            type="submit"
          >
            <span>Submit Inquiry</span>
            <Send aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </form>
  );
}
