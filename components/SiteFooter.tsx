import Link from "next/link";
import { companyLinks, contact, policyLinks } from "@/lib/site-data";

const columnHeadingClass = "text-xs font-bold uppercase tracking-wider text-white";
const columnLinkClass = "text-sm text-footer-muted hover:text-white";

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-8 rounded-t-panel bg-footer px-6 pb-6 pt-10 sm:px-11 sm:pt-11">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
          <span className="font-display text-lg font-bold text-white">Custom Market Insights</span>
          <p className="text-sm leading-relaxed text-footer-muted">Clarity for consequential decisions.</p>
          <a className="text-sm font-semibold text-sky" href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className={columnHeadingClass}>Research</span>
          <Link className={columnLinkClass} href="/reports">Market reports</Link>
          <Link className={columnLinkClass} href="/blog">Analyst insights</Link>
          <Link className={columnLinkClass} href="/press-releases">Press releases</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className={columnHeadingClass}>Company</span>
          {companyLinks.map(link => <Link className={columnLinkClass} href={link.href} key={link.href}>{link.label}</Link>)}
          <Link className={columnLinkClass} href="/our-team">Our team</Link>
          <Link className={columnLinkClass} href="/locations">Locations</Link>
          <Link className={columnLinkClass} href="/careers">Careers</Link>
          <Link className={columnLinkClass} href="/contact-us">Contact us</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className={columnHeadingClass}>Help &amp; policies</span>
          {policyLinks.map(link => <Link className={columnLinkClass} href={link.href} key={link.href}>{link.label}</Link>)}
        </div>
        <div className="flex flex-col gap-2.5">
          <span className={columnHeadingClass}>Sales &amp; inquiry</span>
          <a className={columnLinkClass} href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className={columnLinkClass} href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
          <span className="text-sm text-footer-muted">D-U-N-S: 12-569-4744</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-footer-line pt-5 text-xs text-footer-dim">
        <span>© {new Date().getFullYear()} CMI Consulting LLC. All rights reserved.</span>
        <span>Company EIN 38-4256051</span>
      </div>
    </footer>
  );
}
