import { useState } from 'react';
import { Check, Coffee, Plus, SlidersHorizontal } from 'lucide-react';
import { BrewCategory, COFFEE_LOTS, CoffeeLot, formatRub } from '../data/coffee';
import { useReveal } from '../hooks/useReveal';

interface CatalogSectionProps {
  selectedLotIds: string[];
  onToggleLot: (lot: CoffeeLot) => void;
  onGoToOrder: () => void;
}

const FILTER_TABS: Array<{ id: BrewCategory; label: string }> = [
  { id: 'all', label: 'Все лоты' },
  { id: 'filter', label: 'Фильтр' },
  { id: 'espresso', label: 'Эспрессо' },
  { id: 'drip', label: 'Дрипы' },
];

function ProfileBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-[#66584E]">{label}</span>
      <div className="flex items-center gap-1" aria-label={`${label}: ${value} из 5`}>
        {[1, 2, 3, 4, 5].map((segment) => (
          <span
            key={segment}
            className="h-1.5 w-6 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: segment <= value ? color : '#E8DFD2',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function CatalogSection({
  selectedLotIds,
  onToggleLot,
  onGoToOrder,
}: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<BrewCategory>('all');
  const { ref, isVisible } = useReveal<HTMLElement>(0.06);

  const filteredLots =
    activeFilter === 'all'
      ? COFFEE_LOTS
      : COFFEE_LOTS.filter((lot) => lot.category === activeFilter);

  const countFor = (cat: BrewCategory) =>
    cat === 'all' ? COFFEE_LOTS.length : COFFEE_LOTS.filter((l) => l.category === cat).length;

  return (
    <section id="catalog" ref={ref} className="border-t border-[#E3D8C8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & Filters */}
        <div
          className={`reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C2592A]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Сезонный лист · Обжарка этой недели</span>
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#1B1410] sm:text-5xl">
              Свежие лоты по способу заваривания
            </h2>
            <p className="mt-3 text-base text-[#57493F]">
              Отмечайте понравившиеся пачки — мы добавим их в вашу дегустационную заявку или
              подстроим под них кофейную подписку.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Фильтр лотов по способу заваривания"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-editorial ${
                    active
                      ? 'border-[#1B1410] bg-[#1B1410] text-[#FAF6F0]'
                      : 'border-[#E3D8C8] bg-[#FFFDF9] text-[#3A2C23] hover:border-[#1B1410]/40 hover:bg-[#F2EAE0]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none ${
                      active ? 'bg-white/15 text-[#FAF6F0]' : 'bg-[#F2EAE0] text-[#66584E]'
                    }`}
                  >
                    {countFor(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected lot banner if user picked any */}
        {selectedLotIds.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#4A5D4E]/30 bg-[#E8EFE9]/75 px-5 py-3.5 text-sm text-[#1B1410]">
            <div className="flex items-center gap-2.5">
              <Coffee className="h-4 w-4 text-[#4A5D4E]" />
              <span>
                Выбрано для дегустации: <strong>{selectedLotIds.length}</strong>{' '}
                {selectedLotIds.length === 1 ? 'лот' : selectedLotIds.length < 5 ? 'лота' : 'лотов'}
              </span>
            </div>
            <button
              type="button"
              onClick={onGoToOrder}
              className="cursor-pointer rounded-full bg-[#4A5D4E] px-4 py-1.5 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A4A3D]"
            >
              Перейти к оформлению
            </button>
          </div>
        )}

        {/* Lot Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLots.map((lot, index) => {
            const isSelected = selectedLotIds.includes(lot.id);
            return (
              <article
                key={lot.id}
                className={`reveal group flex flex-col overflow-hidden rounded-3xl border bg-[#FFFDF9] transition-all duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_22px_42px_-24px_rgba(27,20,16,0.28)] ${
                  isSelected ? 'border-[#C2592A] ring-1 ring-[#C2592A]/30' : 'border-[#E3D8C8]'
                } ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${Math.min(index * 50, 250)}ms` }}
              >
                {/* Top visual swatch band */}
                <div
                  className="relative flex h-32 flex-col justify-between overflow-hidden p-5 text-[#FAF6F0]"
                  style={{ backgroundColor: lot.pouchColor }}
                >
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                    viewBox="0 0 320 130"
                    fill="none"
                  >
                    <path
                      d="M-20 90C50 55 120 115 200 80C260 54 300 20 350 40"
                      stroke="#FAF6F0"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-10 118C65 86 140 132 225 98C280 76 315 55 350 72"
                      stroke="#FAF6F0"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-white/14 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] backdrop-blur-xs">
                      {lot.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] text-[#FAF6F0]/80">
                      SCA {lot.scaScore}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#FAF6F0]/70">
                        {lot.batchCode} · {lot.process}
                      </p>
                      <p className="text-xs font-medium text-[#FAF6F0]/95">{lot.region}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#FAF6F0]/75">{lot.altitude}</span>
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-[26px] font-semibold leading-[1.12] text-[#1B1410]">
                    {lot.name}
                  </h3>

                  {/* Tasting notes */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {lot.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#E3D8C8] bg-[#FAF6F0] px-2.5 py-1 text-xs font-medium text-[#3A2C23]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#57493F]">{lot.description}</p>

                  {/* Flavor profile meters */}
                  <div className="mt-6 space-y-2.5 rounded-2xl border border-[#EFE7DB] bg-[#FAF6F0]/80 p-4">
                    <ProfileBar
                      label="Кислотность"
                      value={lot.profile.acidity}
                      color={lot.category === 'espresso' ? '#4A5D4E' : '#C2592A'}
                    />
                    <ProfileBar label="Сладость" value={lot.profile.sweetness} color="#C2592A" />
                    <ProfileBar label="Плотность" value={lot.profile.body} color="#3A2C23" />
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFE7DB] pt-5">
                    <div>
                      <p className="font-serif text-2xl font-semibold leading-none text-[#1B1410]">
                        {formatRub(lot.priceRub)}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#66584E]">{lot.weightLabel}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleLot(lot)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-editorial ${
                        isSelected
                          ? 'bg-[#4A5D4E] text-[#FAF6F0] hover:bg-[#3A4A3D]'
                          : 'border border-[#1B1410]/20 bg-[#FAF6F0] text-[#1B1410] hover:border-[#C2592A] hover:bg-[#C2592A] hover:text-[#FAF6F0]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>В заявке</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Выбрать лот</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
