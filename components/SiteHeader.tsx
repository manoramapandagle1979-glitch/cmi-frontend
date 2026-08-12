"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, Menu, Phone, Search } from "lucide-react";
import { companyLinks, contact, industries, solutionLinks } from "@/lib/site-data";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/industries", label: "Industries" },
];

const tailLinks = [
  { href: "/our-team", label: "Meet the Analysts" },
  { href: "/about-us", label: "About Us" },
];

/**
 * The home hero is a dark full-bleed panel, so the header sits on top of it
 * transparently until the user scrolls past ~80px. Every other route has a
 * light page background and needs the solid treatment immediately.
 */
function useSolidHeader(overHero: boolean) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  return !overHero || scrolled;
}

function NavLink({ href, label, active, solid }: { href: string; label: string; active: boolean; solid: boolean }) {
  const idle = solid ? "text-ink hover:text-primary" : "text-white/85 hover:text-white";
  const on = solid ? "text-primary" : "text-white";
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`whitespace-nowrap px-2.5 py-2 text-sm font-semibold transition-colors ${active ? on : idle}`}
    >
      {label}
    </Link>
  );
}

function NavMenu({ label, solid, wide = false, children }: { label: string; solid: boolean; wide?: boolean; children: React.ReactNode }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        className={`flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-sm font-semibold transition-colors ${
          solid ? "text-ink hover:text-primary data-[state=open]:text-primary" : "text-white/85 hover:text-white data-[state=open]:text-white"
        }`}
      >
        {label}
        <ChevronDown size={14} strokeWidth={2.5} aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={`z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-auto rounded-card border border-line bg-white p-2 shadow-xl ${
            wide ? "grid w-[min(620px,calc(100vw-32px))] grid-cols-2 gap-1" : "w-[min(420px,calc(100vw-32px))]"
          }`}
          sideOffset={14}
          align="start"
          collisionPadding={16}
          avoidCollisions
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

const menuItemClass = "block rounded-tile px-3 py-2 text-sm text-ink outline-none data-[highlighted]:bg-sky data-[highlighted]:text-primary";
const mobileItemClass = "block rounded-tile px-3 py-2 text-sm text-ink hover:bg-sky hover:text-primary";

export function SiteHeader() {
  const pathname = usePathname();
  const solid = useSolidHeader(pathname === "/");

  return (
    <header
      // Fixed rather than sticky: on the home page the header overlays the dark
      // hero, which is only possible if it takes no space in normal flow.
      // Content clears it via the page-shell / hero top padding.
      className={`fixed inset-x-0 top-0 z-40 w-full transition-colors duration-200 ${
        solid ? "border-b border-line bg-white shadow-sm" : "border-b border-white/10 bg-transparent"
      }`}
    >
      <div className="shell flex items-center justify-between gap-4 py-3.5">
        {/*
          cmi-logo.png is an 8-bit palette PNG with no alpha channel, so it
          carries an opaque white background. It cannot be knocked out with a
          filter for the dark header — instead it sits on a white chip there.
          TODO(client): supply a transparent-background or reversed logo and
          this wrapper can be dropped.
        */}
        <Link
          className={`flex shrink-0 items-center transition-colors ${solid ? "" : "rounded-tile bg-white px-2.5 py-1.5"}`}
          href="/"
          aria-label="Custom Market Insights home"
        >
          <Image src="/cmi-logo.png" alt="" width={255} height={85} priority className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Primary navigation">
          {primaryLinks.map((link) => (
            <NavLink key={link.href} {...link} solid={solid} active={pathname === link.href} />
          ))}

          <NavMenu label="Solutions" solid={solid} wide>
            {solutionLinks.map((link) => (
              <DropdownMenu.Item asChild key={link.href}>
                <Link className={`${menuItemClass} group`} href={link.href}>
                  <span className="block font-semibold group-data-[highlighted]:text-primary">{link.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{link.detail}</span>
                </Link>
              </DropdownMenu.Item>
            ))}
          </NavMenu>

          {tailLinks.map((link) => (
            <NavLink key={link.href} {...link} solid={solid} active={pathname === link.href} />
          ))}

          <NavMenu label="Reports" solid={solid} wide>
            <DropdownMenu.Item asChild>
              <Link className={`${menuItemClass} font-semibold`} href="/reports">
                All market reports
              </Link>
            </DropdownMenu.Item>
            <DropdownMenu.Item asChild>
              <Link className={`${menuItemClass} font-semibold`} href="/blog">
                Analyst insights
              </Link>
            </DropdownMenu.Item>
            {industries.map((industry) => (
              <DropdownMenu.Item asChild key={industry.slug}>
                <Link className={menuItemClass} href={`/reports?category=${encodeURIComponent(industry.slug)}`}>
                  {industry.name}
                </Link>
              </DropdownMenu.Item>
            ))}
          </NavMenu>
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 xl:flex">
          <a
            href={`tel:${contact.phoneHref}`}
            className={`hidden items-center gap-1.5 whitespace-nowrap text-sm font-semibold transition-colors 2xl:flex ${solid ? "text-muted hover:text-ink" : "text-white/85 hover:text-white"}`}
          >
            <Phone size={14} aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
          <Link
            href="/search"
            className={`rounded-full p-2 transition-colors ${solid ? "text-muted hover:text-ink" : "text-white/85 hover:text-white"}`}
            aria-label="Search research"
          >
            <Search size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/contact-us?intent=custom-proposal"
            className="grad-cta ml-0.5 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition-[background-image] 2xl:px-5 2xl:text-sm"
          >
            Request a Proposal
          </Link>
        </div>

        <details className="relative xl:hidden">
          <summary
            className={`flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden ${
              solid ? "bg-surface text-ink" : "bg-white/15 text-white"
            }`}
          >
            <Menu size={18} aria-hidden="true" /> Menu
          </summary>
          <div className="absolute right-0 top-12 z-50 flex max-h-[calc(100vh-120px)] w-[min(340px,calc(100vw-32px))] flex-col gap-0.5 overflow-auto rounded-card border border-line bg-white p-3 shadow-xl">
            {primaryLinks.map((link) => (
              <Link className={mobileItemClass} href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <span className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted">Solutions</span>
            {solutionLinks.map((link) => (
              <Link className={mobileItemClass} href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <span className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted">Research</span>
            <Link className={mobileItemClass} href="/reports">All market reports</Link>
            <Link className={mobileItemClass} href="/blog">Analyst insights</Link>
            <Link className={mobileItemClass} href="/press-releases">Press releases</Link>
            <Link className={mobileItemClass} href="/search">Search research</Link>
            <span className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted">Company</span>
            {companyLinks.map((link) => (
              <Link className={mobileItemClass} href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <Link className={mobileItemClass} href="/contact-us">Contact us</Link>
            <a className={mobileItemClass} href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
            <Link href="/contact-us?intent=custom-proposal" className="grad-cta mt-2 rounded-full px-4 py-3 text-center text-sm font-semibold">
              Request Custom Project Proposal
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
