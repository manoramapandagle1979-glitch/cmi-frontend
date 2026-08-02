import Link from "next/link";
import { companyLinks, contact, policyLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid grid gap-12">
          <div className="footer-brand">
            <span className="footer-mark">Custom Market Insights</span>
            <h2>Clarity for consequential decisions.</h2>
          </div>
          <div className="footer-column">
            <strong>Research</strong>
            <Link href="/reports">Market reports</Link>
            <Link href="/blog">Analyst insights</Link>
            <Link href="/press-releases">Press releases</Link>
          </div>
          <div className="footer-column">
            <strong>Company</strong>
            {companyLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <Link href="/our-team">Our team</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/contact-us">Contact us</Link>
          </div>
          <div className="footer-column">
            <strong>Help &amp; policies</strong>
            {policyLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </div>
          <div className="footer-column footer-contact">
            <strong>Sales &amp; inquiry</strong>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
            <span>D-U-N-S: 12-569-4744</span>
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} CMI Consulting LLC. All rights reserved.</span>
          <span>Company EIN 38-4256051</span>
        </div>
      </div>
    </footer>
  );
}
