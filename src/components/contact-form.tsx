"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";
import { cn } from "@/lib/utils";

type Field = "fullName" | "email" | "mobile" | "message";
type Errors = Partial<Record<Field, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

// Same rules as the form on main (src/app/actions.ts), checked in the browser because the site is a static export.
function validate(data: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (data.fullName.trim().length < 2) errors.fullName = "Name must be at least 2 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (data.mobile.replace(/\D/g, "").length < 10) errors.mobile = "Please enter a valid mobile number.";
  const message = data.message.trim();
  if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 500) errors.message = "Message must be less than 500 characters.";
  return errors;
}

const fields: { name: Field; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name", placeholder: "Juan dela Cruz" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "mobile", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "0917 123 4567" },
];

const inputClass =
  "mt-2 block w-full rounded-sm border border-paper/20 bg-paper/[0.04] px-4 py-3 text-base text-paper placeholder:text-paper/40 transition-colors focus:border-glint aria-[invalid=true]:border-red-300";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<Field, string>;
    const found = validate(raw);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      setStatus({ kind: "idle" });
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: raw.fullName.trim(),
          email: raw.email.trim(),
          mobile: raw.mobile.trim(),
          message: raw.message.trim(),
        }),
      });
      if (response.ok) {
        formRef.current?.reset();
        setStatus({ kind: "success" });
        return;
      }
      const data = await response.json().catch(() => null);
      const detail = data?.errors?.map((x: { message: string }) => x.message).join(", ");
      setStatus({ kind: "error", message: detail || "We could not send your request. Please try again, or call the clinic." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again, or call the clinic." });
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="contact-form-note" className="mt-8">
      <p id="contact-form-note" className="text-sm text-paper/60">
        All fields are required. The clinic will reply to confirm your schedule.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={cn(f.name === "fullName" && "sm:col-span-2")}>
            <label htmlFor={`cf-${f.name}`} className="eyebrow text-paper/80">
              {f.label}
            </label>
            <input
              id={`cf-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              inputMode={f.type === "tel" ? "tel" : undefined}
              placeholder={f.placeholder}
              required
              aria-invalid={errors[f.name] ? true : undefined}
              aria-describedby={errors[f.name] ? `cf-${f.name}-error` : undefined}
              className={inputClass}
            />
            {errors[f.name] && (
              <p id={`cf-${f.name}-error`} className="mt-2 text-sm text-red-300">
                {errors[f.name]}
              </p>
            )}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="eyebrow text-paper/80">
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            maxLength={500}
            required
            placeholder="Your eye concern and the clinic and day you prefer"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
            className={cn(inputClass, "resize-y")}
          />
          {errors.message && (
            <p id="cf-message-error" className="mt-2 text-sm text-red-300">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          aria-disabled={sending}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-signal px-7 py-4 font-medium text-white transition-colors hover:bg-paper hover:text-ink disabled:cursor-wait disabled:opacity-70 disabled:hover:bg-signal disabled:hover:text-white"
        >
          {sending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send appointment request
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status" className="mt-6 empty:hidden">
        {status.kind === "success" && (
          <p className="flex items-start gap-3 rounded-sm border border-glint/40 p-4 text-paper">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-glint" aria-hidden="true" />
            Thank you. Your request has been sent, and the clinic will contact you to confirm your appointment.
          </p>
        )}
        {status.kind === "error" && (
          <p className="rounded-sm border border-red-300/50 p-4 text-red-200">{status.message}</p>
        )}
        {Object.keys(errors).length > 0 && status.kind === "idle" && (
          <p className="sr-only">Please correct the highlighted fields.</p>
        )}
      </div>
    </form>
  );
}
