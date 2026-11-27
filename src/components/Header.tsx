import React, { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { ORDER_LABEL, ORDER_URL } from '../data/menuData';

const NAV_LINKS = [
  { href: '#meny', label: 'Meny' },
  { href: '#lunch', label: 'Lunch' },
  { href: '#galleri', label: 'Galleri' },
  { href: '#om-oss', label: 'Om Oss' },
  { href: '#kontakt', label: 'Kontakt' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#090807]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-wide text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors hover:text-[#EBD282] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          The Salt
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Huvudmeny" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B7AC9A]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#EBD282] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-[#EBD282]/50 bg-gradient-to-b from-[#DFBF54] to-[#B89025] px-4 py-2 text-xs sm:text-sm font-semibold text-[#090807] whitespace-nowrap shrink-0 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:from-[#ECD173] hover:to-[#C89F2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD282]"
          >
            <span>{ORDER_LABEL}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Stäng navigering' : 'Öppna navigering'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37]/30 text-[#EBD282] md:hidden hover:bg-[#D4AF37]/10 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobilmeny"
          className="border-t border-[#D4AF37]/20 bg-[#0F0D0A] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-sm px-3 text-base font-medium text-[#F5EFE6] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#EBD282]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
