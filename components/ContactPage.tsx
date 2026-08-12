import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { LegacyEnquiryForm } from "@/components/LegacyEnquiryForm";

const detailRow = "flex gap-3.5 border-b border-line py-5 first:pt-0 last:border-0";

/**
 * CTAs across the site link here with ?intent=… so the visitor lands on a form
 * that already reflects what they clicked, rather than a generic enquiry box.
 *
 * `kind` must stay within the set the API accepts — commerce/store.go and the
 * enquiries table's CHECK constraint both allow only 'sample', 'customization'
 * and 'contact'. Adding a new kind means a backend change plus a migration.
 */
const intents: Record<string, { eyebrow: string; heading: string; intro: string; formHeading: string; kind: string; prefill: string }> = {
  "custom-proposal": {
    eyebrow: "Custom project proposal",
    heading: "Tell us the question. We will scope the work.",
    intro:
      "Describe the decision, the market, the geography, and the date you need an answer by. We will come back with a proposed scope, method, and timeline.",
    formHeading: "Request a custom project proposal",
    kind: "customization",
    prefill: "I would like a proposal for a custom research project.\n\nMarket / category:\nGeographies:\nDecision this supports:\nNeeded by:",
  },
  sample: {
    eyebrow: "Free sample",
    heading: "See the scope before you commit.",
    intro: "Tell us which report you are considering and we will send a sample covering the structure, segmentation, and table of contents.",
    formHeading: "Request a free sample",
    kind: "sample",
    prefill: "Please send a sample for the following report:\n\nReport title:",
  },
  newsletter: {
    eyebrow: "Research updates",
    heading: "Get new research as it publishes.",
    intro: "We will add you to the CMI research update list. Tell us which industries you follow so the updates stay relevant.",
    formHeading: "Subscribe to research updates",
    kind: "contact",
    prefill: "Please add me to the CMI research update list.\n\nIndustries of interest:",
  },
};

const defaultIntent = {
  eyebrow: "Contact CMI",
  heading: "Tell us what you need to understand.",
  intro:
    "Share the market, geography, decision, and timing. Our client-service team will connect you with the right report or research specialist.",
  formHeading: "Send a research enquiry",
  kind: "contact",
  prefill: "",
};

export function ContactPage({ intent }: { intent?: string }) {
  const active = (intent && intents[intent]) || defaultIntent;
  // The email typed into the footer newsletter field arrives as ?email=…, but
  // it is deliberately not auto-filled here — the visitor re-enters it on a
  // form that states what they are consenting to.

  return (
    <main id="main" className="page-shell pb-5">
      <section className="grad-hero rounded-panel p-8 sm:p-11">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-soft">{active.eyebrow}</span>
        <h1 className="mt-3 max-w-xl text-balance font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {active.heading}
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-on-primary">{active.intro}</p>
      </section>

      <section className="grid gap-8 rounded-panel bg-white p-8 sm:p-11 lg:grid-cols-[minmax(260px,.7fr)_minmax(0,1.15fr)]">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Speak with our team</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            For report samples, pricing, licenses, custom research, or order support, use the form or contact us directly.
          </p>
          <dl className="mt-6 border-t border-ink">
            <div className={detailRow}>
              <Mail className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold text-muted">Email</dt>
                <dd className="mt-0.5"><a className="font-semibold text-primary" href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </div>
            </div>
            <div className={detailRow}>
              <Phone className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold text-muted">Sales and support</dt>
                <dd className="mt-0.5"><a className="font-semibold text-primary" href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a></dd>
              </div>
            </div>
            <div className={detailRow}>
              <Clock3 className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold text-muted">Business hours</dt>
                <dd className="mt-0.5 font-semibold text-ink">Monday to Friday, 9:00 AM to 5:00 PM CT</dd>
              </div>
            </div>
            <div className={detailRow}>
              <MapPin className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold text-muted">Coverage</dt>
                <dd className="mt-0.5 font-semibold text-ink">Serving clients across global and regional markets</dd>
              </div>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">{active.formHeading}</h2>
          <p className="mt-2 mb-5 text-[15px] leading-relaxed text-muted">Fields marked as required help us route your request accurately.</p>
          <LegacyEnquiryForm kind={active.kind} defaultMessage={active.prefill} />
        </div>
      </section>
    </main>
  );
}
