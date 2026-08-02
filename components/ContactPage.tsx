import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { LegacyEnquiryForm } from "@/components/LegacyEnquiryForm";

export function ContactPage() {
  return (
    <main>
      <section className="contact-page-hero">
        <div className="shell contact-page-hero-grid">
          <div>
            <p className="contact-page-kicker">Contact CMI</p>
            <h1>Tell us what you need to understand.</h1>
          </div>
          <p>Share the market, geography, decision, and timing. Our client-service team will connect you with the right report or research specialist.</p>
        </div>
      </section>

      <section className="contact-page-body">
        <div className="shell contact-page-grid">
          <div className="contact-details">
            <h2>Speak with our team</h2>
            <p>For report samples, pricing, licenses, custom research, or order support, use the form or contact us directly.</p>
            <dl>
              <div><Mail aria-hidden="true" /><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><Phone aria-hidden="true" /><dt>Sales and support</dt><dd><a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a></dd></div>
              <div><Clock3 aria-hidden="true" /><dt>Business hours</dt><dd>Monday to Friday, 9:00 AM to 5:00 PM CT</dd></div>
              <div><MapPin aria-hidden="true" /><dt>Coverage</dt><dd>Serving clients across global and regional markets</dd></div>
            </dl>
          </div>
          <div className="contact-form-wrap">
            <h2>Send a research enquiry</h2>
            <p>Fields marked as required help us route your request accurately.</p>
            <LegacyEnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
