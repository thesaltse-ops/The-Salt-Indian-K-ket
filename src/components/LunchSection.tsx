import React, { useState } from 'react';
import { ALLERGY_NOTICE, LUNCH_DAYS, LUNCH_INFO, type LunchDayMenu } from '../data/menuData';
import { formatDietaryTags, getDefaultWeekdayId, getLunchMenuByDay } from '../utils/menuFilter';
import { RoyalDivider } from './RoyalCrest';

export function LunchSection() {
  const [selectedDayId, setSelectedDayId] = useState<LunchDayMenu['id']>(() => getDefaultWeekdayId());
  const activeLunch = getLunchMenuByDay(selectedDayId);

  return (
    <section id="lunch" className="scroll-mt-20 border-b border-[#D4AF37]/20 bg-[#0D0B08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
            Vardagar 11:00–14:30
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] [text-wrap:balance]">
            Lunch Meny
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#D7CEBE]">
            {LUNCH_INFO.hours} · {LUNCH_INFO.included}
          </p>
        </div>

        <RoyalDivider className="my-8" />

        {/* Weekday Selector Tabs */}
        <div
          role="tablist"
          aria-label="Välj veckodag för lunchmeny"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {LUNCH_DAYS.map((day) => {
            const isSelected = day.id === selectedDayId;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDayId(day.id)}
                className={`min-h-[44px] rounded-sm border px-5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  isSelected
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090807] font-semibold'
                    : 'border-[#D4AF37]/25 bg-[#13100D] text-[#B7AC9A] hover:border-[#D4AF37]/60 hover:text-[#F5EFE6]'
                }`}
              >
                {day.day}
              </button>
            );
          })}
        </div>

        {/* Active Day Dishes */}
        <div className="mt-8 rounded-sm border border-[#D4AF37]/30 bg-[#120F0B] p-5 sm:p-8 lg:p-10">
          <div className="mb-6 flex flex-col gap-2 border-b border-[#D4AF37]/20 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#EBD282]">
              {activeLunch.day}
            </h3>
            <p className="text-xs sm:text-sm text-[#B7AC9A]">{LUNCH_INFO.included}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
            {activeLunch.dishes.map((dish) => {
              const metaText = formatDietaryTags(dish.tags);
              return (
                <article
                  key={dish.id}
                  className="flex flex-col justify-between border-b border-[#D4AF37]/12 pb-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-base sm:text-[17px] font-semibold text-[#F5EFE6]">
                      {dish.name}
                    </h4>
                    <span className="shrink-0 font-semibold text-base text-[#EBD282] tabular-nums">
                      {dish.price}
                    </span>
                  </div>
                  {dish.description && (
                    <p className="mt-1 text-sm leading-relaxed text-[#B7AC9A]">
                      {dish.description}
                    </p>
                  )}
                  {metaText && (
                    <p className="mt-1.5 text-xs text-[#9E8E76]">{metaText}</p>
                  )}
                </article>
              );
            })}
          </div>

          {/* Lunch Add-ons & Allergy Notice */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#D4AF37]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F5EFE6]">
              <span className="text-xs uppercase tracking-wider text-[#D4AF37]">Tillval till lunchen:</span>
              {LUNCH_INFO.addons.map((addon) => (
                <span key={addon.name} className="tabular-nums">
                  {addon.name} <strong className="font-semibold text-[#EBD282]">{addon.price}</strong>
                </span>
              ))}
            </div>
            <p className="text-xs italic text-[#B7AC9A]">{ALLERGY_NOTICE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
