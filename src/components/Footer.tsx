import React from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { ALLERGY_NOTICE, ORDER_LABEL, ORDER_URL, RESTAURANT_INFO } from '../data/menuData';

export function Footer() {
  return (
    <footer className="bg-[#070605] py-12 text-sm text-[#B7AC9A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/assets/the-salt-logo.png"
              alt="The Salt logotyp"
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain"
            />
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-wide text-[#F5EFE6] hover:text-[#EBD282]"
              >
                The Salt
              </a>
              <p className="mt-0.5 text-xs text-[#9E8E76]">Indian Köket &amp; Juice Bar</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D7CEBE]">
                <a
                  href="#kontakt"
                  className="inline-flex items-center gap-1.5 hover:text-[#EBD282] transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.fullAddress}</span>
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 tabular-nums hover:text-[#EBD282] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Sidfotsmeny" className="flex flex-wrap items-center gap-6">
            <a href="#meny" className="hover:text-[#EBD282] transition-colors">
              Meny
            </a>
            <a href="#lunch" className="hover:text-[#EBD282] transition-colors">
              Lunch
            </a>
            <a href="#galleri" className="hover:text-[#EBD282] transition-colors">
              Galleri
            </a>
            <a href="#om-oss" className="hover:text-[#EBD282] transition-colors">
              Om Oss
            </a>
            <a href="#kontakt" className="hover:text-[#EBD282] transition-colors">
              Kontakt
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#EBD282] hover:underline"
            >
              <span>{ORDER_LABEL}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#8E8372] sm:flex-row sm:items-center sm:justify-between">
          <p>{ALLERGY_NOTICE}</p>
          <p>© {new Date().getFullYear()} The Salt. Alla rättigheter förbehållna.</p>
        </div>
      </div>
    </footer>
  );
}
