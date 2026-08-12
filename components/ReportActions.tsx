"use client";

import { FormEvent, useState } from "react";

const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api/v1";

const fieldClass = "flex flex-col gap-1.5 text-xs font-semibold text-ink";
const controlClass = "min-h-[44px] w-full rounded-tile border border-line bg-white px-3.5 text-sm font-normal text-ink placeholder:text-muted-light focus-visible:outline-primary";

export function ReportActions({ contentId, title, price }: { contentId: string; title: string; price?: number }) {
  const [mode, setMode] = useState<"sample" | "order">("sample");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    setMessage("");
    const form = new FormData(e.currentTarget);
    const common = {
      content_id: contentId,
      customer_name: form.get("name"),
      name: form.get("name"),
      work_email: form.get("email"),
      company: form.get("company"),
      country: form.get("country"),
      consent: form.get("consent") === "on",
      website: form.get("website"),
    };
    const body = mode === "sample" ? { ...common, kind: "sample", message: form.get("message") } : { ...common, license_type: form.get("license_type") };
    const response = await fetch(`${api}/${mode === "sample" ? "enquiries" : "orders"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "Unable to submit your request.");
      setState("idle");
      return;
    }
    setMessage(
      mode === "sample"
        ? "Thank you. Our research team will send the sample shortly."
        : `Order request ${result.data.order_number} is ready for review. Our team will contact you with secure payment instructions.`,
    );
    setState("done");
  }

  return (
    <section className="flex flex-col gap-4" aria-labelledby="report-action-title">
      <div className="grid grid-cols-2 gap-1 rounded-full bg-surface p-1" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "sample"}
          onClick={() => { setMode("sample"); setState("idle"); setMessage(""); }}
          className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${mode === "sample" ? "bg-white text-ink" : "text-muted"}`}
        >
          Request sample
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "order"}
          onClick={() => { setMode("order"); setState("idle"); setMessage(""); }}
          className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${mode === "order" ? "bg-white text-ink" : "text-muted"}`}
        >
          Buy report
        </button>
      </div>

      <h2 id="report-action-title" className="font-display text-lg font-semibold text-ink">
        {mode === "sample" ? "Review before you decide" : `Purchase ${title}`}
      </h2>
      <p className="text-sm text-muted">
        {mode === "sample"
          ? "Receive a sample of the report scope and table of contents."
          : price
            ? `Single-user licenses start at $${price.toLocaleString("en-US")}. Final payment is handled securely after review.`
            : "Request pricing and secure payment instructions."}
      </p>

      {state === "done" ? (
        <div className="rounded-tile bg-mint/30 p-4 text-sm font-semibold text-primary-pressed" role="status">{message}</div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className={fieldClass}>Full name<input className={controlClass} name="name" autoComplete="name" required /></label>
          <label className={fieldClass}>Work email<input className={controlClass} name="email" type="email" autoComplete="email" required /></label>
          <label className={fieldClass}>Company<input className={controlClass} name="company" autoComplete="organization" required /></label>
          <label className={fieldClass}>Country<input className={controlClass} name="country" autoComplete="country-name" required /></label>
          {mode === "sample" ? (
            <label className={fieldClass}>What would you like to evaluate?<textarea className={`${controlClass} min-h-[76px] resize-y py-2.5`} name="message" rows={3} /></label>
          ) : (
            <label className={fieldClass}>
              License
              <select className={controlClass} name="license_type">
                <option value="single">Single user</option>
                <option value="team">Team</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </label>
          )}
          <label className="flex items-start gap-2 text-xs font-normal text-ink">
            <input name="consent" type="checkbox" required className="mt-0.5" /> I agree to be contacted about this request.
          </label>
          {message && <div className="rounded-tile bg-red-50 p-3 text-sm text-red-700" role="alert">{message}</div>}
          <button
            className="min-h-[46px] w-full rounded-full bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-pressed disabled:opacity-60"
            disabled={state === "busy"}
          >
            {state === "busy" ? "Submitting…" : mode === "sample" ? "Request sample" : "Request secure checkout"}
          </button>
        </form>
      )}
    </section>
  );
}
