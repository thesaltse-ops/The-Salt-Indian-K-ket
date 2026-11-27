import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALLERGY_NOTICE, MENU_CATEGORIES } from '../data/menuData';
import {
  countMenuItems,
  filterMenuCategories,
  formatDietaryTags,
  type FilterMode,
} from '../utils/menuFilter';
import { RoyalCorner, RoyalDivider } from './RoyalCrest';

const FILTER_OPTIONS: { id: FilterMode; label: string }[] = [
  { id: 'alla', label: 'Alla rätter' },
  { id: 'vegetarisk', label: 'Vegetarisk' },
  { id: 'mild', label: 'Mild' },
  { id: 'stark', label: 'Mellan / Stark' },
];

export function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENU_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterMode, setFilterMode] = useState<FilterMode>('alla');

  const filteredCategories = useMemo(
    () => filterMenuCategories(MENU_CATEGORIES, activeCategoryId, searchQuery, filterMode),
    [activeCategoryId, searchQuery, filterMode],
  );

  const totalVisible = useMemo(() => countMenuItems(filteredCategories), [filteredCategories]);
  const isSearching = searchQuery.trim().length > 0;
  const activeCategory = MENU_CATEGORIES.find((c) => c.id === activeCategoryId) ?? MENU_CATEGORIES[0];

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterMode('alla');
  };

  return (
    <section id="meny" className="scroll-mt-20 border-b border-[#D4AF37]/20 bg-[#090807] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
            À La Carte
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] [text-wrap:balance]">
            The Salt Meny
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B7AC9A]">
            {isSearching
              ? `Visar ${totalVisible} rätter som matchar "${searchQuery.trim()}" i hela menyn.`
              : activeCategory.subtitle}
          </p>
        </div>

        <RoyalDivider className="my-8" />

        {/* Search + Dietary Filters Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="menu-search" className="sr-only">
              Sök i hela menyn
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]/80"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Sök rätt, t.ex. Butter Masala, Naan, Kulfi..."
              className="min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#13100D] py-2.5 pr-10 pl-10 text-sm text-[#F5EFE6] placeholder:text-[#8E8372] focus:border-[#D4AF37] focus:outline-none"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Rensa sökning"
                className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-[#B7AC9A] hover:text-[#F5EFE6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrera efter kost eller styrka"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#D4AF37]/25 bg-[#120F0B] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filterMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilterMode(option.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                    active
                      ? 'bg-[#D4AF37] text-[#090807] font-semibold'
                      : 'text-[#B7AC9A] hover:text-[#F5EFE6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menykategorier"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = !isSearching && category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategoryId(category.id);
                }}
                className={`min-h-[42px] rounded-sm border px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090807] font-semibold'
                    : 'border-[#D4AF37]/25 bg-[#100D0A] text-[#B7AC9A] font-medium hover:border-[#D4AF37]/60 hover:text-[#F5EFE6]'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Menu Card Container */}
        <div className="relative mt-6 rounded-sm border border-[#D4AF37]/30 bg-[#110E0B] p-5 sm:p-8 lg:p-10">
          <RoyalCorner className="pointer-events-none absolute top-2.5 left-2.5 hidden h-9 w-9 sm:block" />
          <RoyalCorner className="pointer-events-none absolute top-2.5 right-2.5 hidden h-9 w-9 rotate-90 sm:block" />
          <RoyalCorner className="pointer-events-none absolute bottom-2.5 right-2.5 hidden h-9 w-9 rotate-180 sm:block" />
          <RoyalCorner className="pointer-events-none absolute bottom-2.5 left-2.5 hidden h-9 w-9 -rotate-90 sm:block" />

          {filteredCategories.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-display text-2xl text-[#F5EFE6]">
                Inga rätter matchade din filtrering
              </p>
              <p className="mt-2 text-sm text-[#B7AC9A]">
                Prova ett annat sökord eller återställ filtren för att se hela sortimentet.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-sm border border-[#D4AF37]/50 bg-[#1B1610] px-5 py-2 text-sm font-medium text-[#EBD282] transition-colors hover:bg-[#D4AF37] hover:text-[#090807]"
              >
                Återställ sökning och filter
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((category) => (
                <div key={category.id} className="space-y-10">
                  {isSearching && (
                    <div className="border-b border-[#D4AF37]/25 pb-2">
                      <h3 className="font-display text-2xl font-semibold text-[#EBD282]">
                        {category.label}
                      </h3>
                    </div>
                  )}

                  {category.groups.map((group) => (
                    <div key={group.id}>
                      <div className="mb-5 border-b border-[#D4AF37]/20 pb-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#EBD282]">
                          {group.title}
                        </h3>
                        {group.description && (
                          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#B7AC9A]">
                            {group.description}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
                        {group.items.map((item) => {
                          const metaText = formatDietaryTags(item.tags);
                          return (
                            <article
                              key={item.id}
                              className="flex flex-col justify-between border-b border-[#D4AF37]/12 pb-4 last:border-b-0 md:last:border-b"
                            >
                              <div className="flex items-baseline justify-between gap-4">
                                <h4 className="text-base sm:text-[17px] font-semibold text-[#F5EFE6]">
                                  {item.name}
                                </h4>
                                <span className="shrink-0 font-semibold text-base text-[#EBD282] tabular-nums">
                                  {item.price}
                                </span>
                              </div>

                              {item.description && (
                                <p className="mt-1 text-sm leading-relaxed text-[#B7AC9A]">
                                  {item.description}
                                </p>
                              )}

                              {(metaText || item.dineInOnly) && (
                                <p className="mt-1.5 text-xs text-[#9E8E76]">
                                  {[metaText, item.dineInOnly ? 'Ej avhämtning' : '']
                                    .filter(Boolean)
                                    .join(' · ')}
                                </p>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Allergy Notice inside menu footer */}
          <div className="mt-10 border-t border-[#D4AF37]/20 pt-5 text-center">
            <p className="text-xs sm:text-sm italic text-[#D7CEBE]">{ALLERGY_NOTICE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
