"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ArrowUpRight, ChevronDown, Menu, Phone, Search } from "lucide-react";
import { companyLinks, contact, industries } from "@/lib/site-data";
import { CategoryLinks } from "@/components/CategoryLinks";

const links = [
  { href: "/reports", label: "Reports" },
  { href: "/blog", label: "Insights" },
];

function NavPill({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-white text-ink" : "text-muted hover:text-ink"}`}
    >
      {label}
    </Link>
  );
}

function NavMenu({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink data-[state=open]:text-ink">
        {label}
        <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={`z-30 max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-auto rounded-card border border-line bg-white p-2 shadow-lg ${wide ? "grid w-[min(520px,calc(100vw-32px))] grid-cols-2" : "w-60"}`}
          sideOffset={12}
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

const menuItemClass = "block rounded-md px-3 py-2 text-sm text-ink outline-none data-[highlighted]:bg-surface data-[highlighted]:text-primary";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between gap-6 rounded-card bg-white px-4 py-3 sm:px-6">
      <Link className="flex items-center gap-2" href="/" aria-label="Custom Market Insights home">
        <Image src="/cmi-logo.png" alt="" width={254} height={85} priority className="h-8 w-auto" />
      </Link>

      <nav className="hidden items-center gap-1 rounded-full bg-surface p-1 lg:flex" aria-label="Primary navigation">
        <NavMenu label="Categories" wide>
          {industries.map((industry) => (
            <DropdownMenu.Item asChild key={industry.name}>
              <Link className={menuItemClass} href={`/reports?category=${encodeURIComponent(industry.slug)}`}>
                {industry.name}
              </Link>
            </DropdownMenu.Item>
          ))}
        </NavMenu>
        {links.map((link) => (
          <NavPill key={link.href} href={link.href} label={link.label} active={pathname === link.href} />
        ))}
        <NavMenu label="Company">
          {companyLinks.map((link) => (
            <DropdownMenu.Item asChild key={link.href}>
              <Link className={menuItemClass} href={link.href}>
                {link.label}
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Item asChild>
            <Link className={menuItemClass} href="/contact-us">
              Contact us
            </Link>
          </DropdownMenu.Item>
        </NavMenu>
      </nav>

      <div className="hidden items-center gap-4 lg:flex">
        <a href={`tel:${contact.phoneHref}`} className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
          <Phone size={14} aria-hidden="true" />
          {contact.phoneDisplay}
        </a>
        <Link href="/search" className="rounded-full p-2 text-muted hover:text-ink" aria-label="Search research">
          <Search size={18} aria-hidden="true" />
        </Link>
        <Link href="/search" className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed">
          Request a brief
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <details className="relative lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
          <Menu size={18} aria-hidden="true" /> Menu
        </summary>
        <div className="absolute right-0 top-12 z-30 flex w-[min(320px,calc(100vw-32px))] max-h-[calc(100vh-120px)] flex-col gap-1 overflow-auto rounded-card border border-line bg-white p-3 shadow-lg">
          {links.map((link) => (
            <Link className={menuItemClass} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <span className="px-3 pt-3 pb-1 text-xs font-semibold text-muted">Report categories</span>
          <CategoryLinks className="flex flex-wrap gap-2 px-3" />
          <span className="px-3 pt-3 pb-1 text-xs font-semibold text-muted">Company</span>
          {companyLinks.map((link) => (
            <Link className={menuItemClass} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className={menuItemClass} href="/press-releases">Press releases</Link>
          <Link className={menuItemClass} href="/contact-us">Contact us</Link>
          <Link className={menuItemClass} href="/search">Search research</Link>
          <a className={menuItemClass} href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
        </div>
      </details>
    </header>
  );
}
