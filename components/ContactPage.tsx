import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { LegacyEnquiryForm } from "@/components/LegacyEnquiryForm";

const detailRow = "flex gap-3.5 border-b border-line py-5 first:pt-0 last:border-0";

export function ContactPage() {
  return (
    <main className="flex flex-col gap-5">
      <section className="rounded-panel bg-primary p-8 sm:p-11">
        <span className="text-xs font-bold uppercase tracking-wider text-on-primary-muted">Contact CMI</span>
        <h1 className="mt-3 max-w-xl text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Tell us what you need to understand.</h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-on-primary">Share the market, geography, decision, and timing. Our client-service team will connect you with the right report or research specialist.</p>
      </section>

      <section className="grid gap-8 rounded-panel bg-white p-8 sm:p-11 lg:grid-cols-[minmax(260px,.7fr)_minmax(0,1.15fr)]">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Speak with our team</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">For report samples, pricing, licenses, custom research, or order support, use the form or contact us directly.</p>
          <dl className="mt-6 border-t border-ink">
            <div className={detailRow}><Mail className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="text-xs font-semibold text-muted">Email</dt><dd className="mt-0.5"><a className="font-semibold text-primary" href={`mailto:${contact.email}`}>{contact.email}</a></dd></div></div>
            <div className={detailRow}><Phone className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="text-xs font-semibold text-muted">Sales and support</dt><dd className="mt-0.5"><a className="font-semibold text-primary" href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a></dd></div></div>
            <div className={detailRow}><Clock3 className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="text-xs font-semibold text-muted">Business hours</dt><dd className="mt-0.5 font-semibold text-ink">Monday to Friday, 9:00 AM to 5:00 PM CT</dd></div></div>
            <div className={detailRow}><MapPin className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="text-xs font-semibold text-muted">Coverage</dt><dd className="mt-0.5 font-semibold text-ink">Serving clients across global and regional markets</dd></div></div>
          </dl>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Send a research enquiry</h2>
          <p className="mt-2 mb-5 text-[15px] leading-relaxed text-muted">Fields marked as required help us route your request accurately.</p>
          <LegacyEnquiryForm />
        </div>
      </section>
    </main>
  );
}
