import React from 'react';
import { ArrowDown, ExternalLink, MapPin, Phone } from 'lucide-react';
import { ORDER_LABEL, ORDER_URL, RESTAURANT_INFO } from '../data/menuData';
import { RoyalCorner, RoyalDivider } from './RoyalCrest';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D4AF37]/20 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.12)_0%,_rgba(9,8,7,0.96)_60%,_#090807_100%)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Copy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-tight text-gold-gradient [text-wrap:balance]">
              The Salt
            </h1>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#F5EFE6]">
              Indian Köket &amp; Juice Bar
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#B7AC9A]">
              Välkommen till The Salt — en rofylld oas där doften av nybakat naanbröd från lerugn möter
              långkokta bengaliska grytor, milda favoriter och färskpressade juicer.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm border border-[#EBD282]/60 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-6 py-3 text-sm font-semibold text-[#090807] whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(212,175,55,0.2)] transition-transform duration-150 hover:-translate-y-0.5 hover:from-[#EED376] hover:to-[#C89E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD282]"
              >
                <span>{ORDER_LABEL}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#meny"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#13100D] px-6 py-3 text-sm font-medium text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:text-[#EBD282] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Utforska Menyn</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D7CEBE]">
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#EBD282]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.fullAddress}</span>
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-[#EBD282]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Framed Royal Crest Visual Panel */}
          <div className="lg:col-span-5 flex">
            <div className="relative flex w-full flex-col items-center justify-center rounded-sm border border-[#D4AF37]/30 bg-[#120F0B] p-8 sm:p-10 text-center">
              <RoyalCorner className="pointer-events-none absolute top-3 left-3 h-10 w-10" />
              <RoyalCorner className="pointer-events-none absolute top-3 right-3 h-10 w-10 rotate-90" />
              <RoyalCorner className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rotate-180" />
              <RoyalCorner className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -rotate-90" />

              <div className="relative flex items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#090807] p-4 shadow-[0_0_40px_rgba(212,175,55,0.12)]">
                <img
                  src="/assets/the-salt-logo.png"
                  alt="The Salt — Indian Köket & Juice Bar logotyp"
                  referrerPolicy="no-referrer"
                  className="h-36 w-auto sm:h-44 object-contain"
                />
              </div>

              <RoyalDivider className="my-5 w-full" />

              <div className="space-y-1.5 text-sm text-[#D7CEBE]">
                <p>Tandoorigrillat i äkta lerugn</p>
                <p className="text-xs text-[#B7AC9A]">
                  Milda rätter · Klassiska grytor · Färsk Juice Bar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column culinary highlights strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#D4AF37]/25 bg-[#D4AF37]/20 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#0F0C09] p-5">
            <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Vardagslunch</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[#F5EFE6] tabular-nums">
              11:00 – 14:30
            </p>
            <p className="mt-1 text-xs text-[#B7AC9A]">Sallad, basmatiris, saft &amp; kaffe ingår</p>
          </div>
          <div className="bg-[#0F0C09] p-5">
            <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Styrkegrader</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[#F5EFE6]">
              Mild till Mycket Stark
            </p>
            <p className="mt-1 text-xs text-[#B7AC9A]">Anpassas alltid efter ert önskemål</p>
          </div>
          <div className="bg-[#0F0C09] p-5">
            <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Hantverk</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[#F5EFE6]">
              Äkta Lerugn
            </p>
            <p className="mt-1 text-xs text-[#B7AC9A]">Tandoori &amp; nygräddat naanbröd</p>
          </div>
          <div className="bg-[#0F0C09] p-5">
            <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Avhämtning</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[#F5EFE6]">
              Beställ Online
            </p>
            <p className="mt-1 text-xs text-[#B7AC9A]">Snabb upphämtning direkt från köket</p>
          </div>
        </div>
      </div>
    </section>
  );
}
