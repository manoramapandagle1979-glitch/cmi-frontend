"use client";

import Link from "next/link";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ArrowUpRight, ChevronDown, Menu, Search } from "lucide-react";
import { companyLinks, contact, industries } from "@/lib/site-data";
import { CategoryLinks } from "@/components/CategoryLinks";

const links = [
  { href: "/reports", label: "Reports" },
  { href: "/blog", label: "Insights" },
];

function NavMenu({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="nav-menu-trigger">
        {label}<ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className={`nav-panel${wide ? " industry-panel" : ""}`} sideOffset={12} align="start" collisionPadding={16}>
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-20 border-b border-rule bg-white">
      <div className="contact-bar">
        <div className="shell">
          <span>Sales &amp; inquiry</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phoneHref}`}>Sale/Support {contact.phoneDisplay}</a>
        </div>
      </div>
      <nav className="shell nav" aria-label="Primary navigation">
        <Link className="brand" href="/" aria-label="Custom Market Insights home">
          <Image className="brand-logo" src="/cmi-logo.png" alt="" width={254} height={85} priority />
        </Link>
        <div className="nav-links">
          <NavMenu label="Categories" wide>
            {industries.map((industry) => (
              <DropdownMenu.Item asChild key={industry.name}>
                <Link href={`/reports?category=${encodeURIComponent(industry.slug)}`}>{industry.name}</Link>
              </DropdownMenu.Item>
            ))}
          </NavMenu>
          {links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          <NavMenu label="Company">
            {companyLinks.map(link => (
              <DropdownMenu.Item asChild key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </DropdownMenu.Item>
            ))}
            <DropdownMenu.Item asChild><Link href="/contact-us">Contact us</Link></DropdownMenu.Item>
          </NavMenu>
        </div>
        <div className="nav-actions">
          <Link className="nav-search" href="/search"><Search size={17} aria-hidden="true" /> Search research</Link>
          <Link className="nav-brief" href="/search">Request a brief <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <details className="mobile-nav">
          <summary className="flex cursor-pointer items-center gap-2"><Menu size={18} aria-hidden="true" /> Menu</summary>
          <div className="mobile-menu">
            {links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <span className="mobile-menu-label">Report categories</span>
            <CategoryLinks className="mobile-category-links" />
            <span className="mobile-menu-label">Company</span>
            {companyLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <Link href="/press-releases">Press releases</Link>
            <Link href="/contact-us">Contact us</Link>
            <Link href="/search">Search research</Link>
            <Link href="/search">Request a brief</Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
