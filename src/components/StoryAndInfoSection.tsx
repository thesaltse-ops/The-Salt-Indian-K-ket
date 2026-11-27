import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { ALLERGY_NOTICE, ORDER_LABEL, ORDER_URL } from '../data/menuData';
import { RoyalDivider } from './RoyalCrest';

export function StoryAndInfoSection() {
  return (
    <section id="om-oss" className="scroll-mt-20 border-b border-[#D4AF37]/20 bg-[#090807] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
              Vår Filosofi
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] [text-wrap:balance]">
              Gästfrihet, äkta kryddor och färskpressad energi.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B7AC9A]">
              På The Salt möts det nordiska sinnet för lugn och kvalitet med det kungliga indiska och
              bengaliska kökets djupaste smaker. Våra tandoorirätter och vårt saftiga naanbröd gräddas i
              äkta lerugn, medan våra klassiska grytor får sjuda långsamt med färsk ingefära, vitlök,
              koriander och rostade kryddblandningar.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#B7AC9A]">
              I vår Juice Bar blandar vi dessutom nypressade frukt- och grönsaksjuicer, krämig Shahi
              Lassi med saffran samt växtbaserade veganska shakes — perfekt att kombinera med middagen
              eller ta med på språng.
            </p>

            <RoyalDivider className="my-7 justify-start" />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#EBD282]">
                  01. Special Thali i restaurangen
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B7AC9A]">
                  Prova kockens utvalda trerätters Thali med ris, naanbröd och tillbehör — serveras
                  exklusivt på plats i vår matsal.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#EBD282]">
                  02. Allergier &amp; Önskemål
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B7AC9A]">
                  {ALLERGY_NOTICE} Vi anpassar alltid hetta och tillbehör efter era önskemål.
                </p>
              </div>
            </div>
          </div>

          {/* Right Callout Card: Order + Original PDF Menus */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#D4AF37]/30 bg-[#120F0B] p-7 sm:p-9">
              <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
                Avhämtning &amp; Meny
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6]">
                Redo för middag eller lunch?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B7AC9A]">
                Beställ din favorit direkt online för smidig avhämtning, eller ladda ner våra
                fullständiga menyer som PDF.
              </p>

              <div className="mt-6">
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#EBD282]/60 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-6 py-3 text-sm font-semibold text-[#090807] whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:from-[#EED376] hover:to-[#C89E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD282]"
                >
                  <span>{ORDER_LABEL}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 space-y-3 border-t border-[#D4AF37]/20 pt-5 text-sm">
                <p className="text-xs uppercase tracking-wider text-[#D4AF37]">
                  Ladda ner meny (PDF)
                </p>
                <a
                  href="/assets/aistudio/Copy_of_THE_SALT_20261125_220249_0000_6652814c.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 text-[#F5EFE6] transition-colors hover:text-[#EBD282]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>The Salt À la Carte Meny (PDF)</span>
                </a>
                <a
                  href="/assets/aistudio/Lunch_Meny_20261125_220146_0000_d307ff49.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 text-[#F5EFE6] transition-colors hover:text-[#EBD282]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>The Salt Lunch Meny Måndag–Fredag (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
