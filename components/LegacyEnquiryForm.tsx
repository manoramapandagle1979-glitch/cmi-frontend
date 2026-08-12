"use client";

import { FormEvent, useState } from "react";

const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api/v1";
const fieldClass = "flex flex-col gap-1.5 text-sm font-semibold text-ink";
const controlClass = "min-h-[48px] w-full rounded-tile border border-line bg-white px-4 text-sm font-normal text-ink placeholder:text-muted-light focus-visible:outline-primary";

export function LegacyEnquiryForm({ kind = "contact", defaultMessage = "" }: { kind?: string; defaultMessage?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("busy");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch(`${api}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind,
        name: form.get("name"),
        work_email: form.get("email"),
        company: form.get("company"),
        phone: form.get("phone"),
        country: form.get("country"),
        message: form.get("message"),
        consent: form.get("consent") === "on",
        website: form.get("website"),
      }),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      setMessage(result.error || "Unable to submit your request. Please try again.");
      setState("idle");
      return;
    }

    setMessage("Thank you. One of our experts will contact you shortly.");
    setState("done");
  }

  return (
    <section className="rounded-card bg-surface p-6" aria-label="Connect with our experts">
      {state === "done" ? (
        <div className="rounded-tile bg-mint/30 p-4 text-sm font-semibold text-primary-pressed" role="status">{message}</div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={fieldClass}>Full name<input className={controlClass} name="name" autoComplete="name" required /></label>
            <label className={fieldClass}>Work email<input className={controlClass} name="email" type="email" autoComplete="email" required /></label>
            <label className={fieldClass}>Company<input className={controlClass} name="company" autoComplete="organization" required /></label>
            <label className={fieldClass}>Phone<input className={controlClass} name="phone" type="tel" autoComplete="tel" /></label>
            <label className={fieldClass}>Country<input className={controlClass} name="country" autoComplete="country-name" required /></label>
            <label className={`${fieldClass} sm:col-span-2`}>How can we help?<textarea className={`${controlClass} min-h-[100px] resize-y py-3`} name="message" rows={4} defaultValue={defaultMessage} /></label>
          </div>
          <label className="flex items-start gap-2 text-sm font-normal text-ink">
            <input className="mt-0.5" name="consent" type="checkbox" required /> I agree to be contacted about this request.
          </label>
          {message && <div className="rounded-tile bg-red-50 p-3 text-sm text-red-700" role="alert">{message}</div>}
          <button
            className="min-h-[48px] rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed disabled:opacity-60"
            disabled={state === "busy"}
          >
            {state === "busy" ? "Submitting…" : "Connect with an expert"}
          </button>
        </form>
      )}
    </section>
  );
}
