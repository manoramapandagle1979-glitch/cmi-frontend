"use client";

import { FormEvent, useState } from "react";

const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api/v1";

export function LegacyEnquiryForm() {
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
        kind: "contact",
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
    <section className="legacy-enquiry" aria-label="Connect with our experts">
      {state === "done" ? (
        <div className="success-message" role="status">{message}</div>
      ) : (
        <form onSubmit={submit}>
          <div className="trap" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="legacy-enquiry-grid">
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Company<input name="company" autoComplete="organization" required /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Country<input name="country" autoComplete="country-name" required /></label>
            <label className="legacy-enquiry-message">How can we help?<textarea name="message" rows={4} /></label>
          </div>
          <label className="consent">
            <input name="consent" type="checkbox" required /> I agree to be contacted about this request.
          </label>
          {message && <div className="form-error" role="alert">{message}</div>}
          <button className="button" disabled={state === "busy"}>
            {state === "busy" ? "Submitting…" : "Connect with an expert"}
          </button>
        </form>
      )}
    </section>
  );
}
