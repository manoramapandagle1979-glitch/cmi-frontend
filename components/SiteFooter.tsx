import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyLinks, contact, industries, policyLinks, solutionLinks } from "@/lib/site-data";
import { BackToTop } from "@/components/BackToTop";

const headingClass = "text-xs font-bold uppercase tracking-wider text-white";
const linkClass = "text-sm text-footer-muted transition-colors hover:text-white";

// lucide-react v1 removed brand marks, so the LinkedIn glyph is inlined.
function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05A4.17 4.17 0 0 1 17.6 8.7c4 0 4.75 2.63 4.75 6.05V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85V21h-4V9Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="grad-footer mt-0">
      {/* Newsletter */}
      <div className="border-b border-footer-line">
        <div className="shell flex flex-col items-center justify-between gap-6 py-9 lg:flex-row">
          <div>
            <span className="font-display text-xl font-bold text-white">Custom Market Insights</span>
            <p className="mt-1.5 text-sm text-footer-muted">Market intelligence for decisions that cannot rely on instinct alone.</p>
          </div>
          {/* Posts to the contact route until a newsletter provider is chosen. */}
          <form className="flex w-full max-w-lg items-center gap-2" action="/contact-us" method="get">
            <input type="hidden" name="intent" value="newsletter" />
            <label className="sr-only" htmlFor="footer-email">
              Email address for research updates
            </label>
            <div className="relative flex-1">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-light" aria-hidden="true" />
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/20 bg-white/95 py-3 pl-11 pr-4 text-sm text-ink placeholder:text-muted-light focus:outline-none"
              />
            </div>
            <button type="submit" className="grad-cta shrink-0 rounded-full px-6 py-3 text-sm font-semibold">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="shell grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        <div className="flex flex-col gap-2.5">
          <span className={headingClass}>Quick links</span>
          {companyLinks.map((link) => (
            <Link className={linkClass} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className={linkClass} href="/our-team">Meet the Analysts</Link>
          <Link className={linkClass} href="/careers">Careers</Link>
          <Link className={linkClass} href="/contact-us">Contact us</Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className={headingClass}>Solutions</span>
          {solutionLinks.slice(0, 6).map((link) => (
            <Link className={linkClass} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <span className={headingClass}>Popular categories</span>
          {industries.slice(0, 9).map((industry) => (
            <Link className={linkClass} href={`/reports?category=${encodeURIComponent(industry.slug)}`} key={industry.slug}>
              {industry.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className={headingClass}>Contacts</span>
          <p className="flex items-start gap-2.5 text-sm text-footer-muted">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </p>
          <a className={`flex items-center gap-2.5 ${linkClass}`} href={`tel:${contact.phoneHref}`}>
            <Phone size={16} className="shrink-0" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
          <a className={`flex items-center gap-2.5 ${linkClass}`} href={`mailto:${contact.email}`}>
            <Mail size={16} className="shrink-0" aria-hidden="true" />
            {contact.email}
          </a>

          <span className={`${headingClass} mt-2`}>Join us</span>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 rounded-tile border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan hover:bg-white/10"
          >
            <LinkedInIcon />
            LinkedIn
          </a>

          {/*
            TODO(client): the reference footer (dataintelo.com) carries ISO 9001 /
            ISO 27001 / ESOMAR badges and payment-method icons. Neither has been
            confirmed for CMI, so no badge is rendered — claiming an accreditation
            or payment rail the company does not hold is not a placeholder issue.
          */}
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-footer-line">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-footer-dim">
          <span>&copy; {new Date().getFullYear()} CMI Consulting LLC. All rights reserved.</span>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Policies">
            {policyLinks.map((link) => (
              <Link className="transition-colors hover:text-white" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <span>Company EIN 38-4256051 &middot; D-U-N-S 12-569-4744</span>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
