import { useState } from 'react';
import { BrewCategory, COFFEE_LOTS, CoffeeLot, formatRub } from '../data/coffee';
import { useReveal } from '../hooks/useReveal';
import { CheckGlyph, PlusGlyph } from './Icons';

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

function ProfileMeter({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="kora-profile__item-head">
        <span>{label}</span>
        <span className="kora-profile__num">{value}/5</span>
      </div>
      <div className="kora-profile__track" aria-label={`${label}: ${value} из 5`}>
        <div
          className={`kora-profile__fill ${accent ? 'kora-profile__fill--accent' : ''}`}
          style={{ width: `${(value / 5) * 100}%` }}
        />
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
  const { ref, isVisible } = useReveal<HTMLElement>(0.04);

  const filteredLots =
    activeFilter === 'all'
      ? COFFEE_LOTS
      : COFFEE_LOTS.filter((lot) => lot.category === activeFilter);

  const countFor = (cat: BrewCategory) =>
    cat === 'all' ? COFFEE_LOTS.length : COFFEE_LOTS.filter((l) => l.category === cat).length;

  return (
    <section id="catalog" ref={ref} className="kora-catalog">
      <div className="kora-container">
        <div className={`reveal kora-section-head ${isVisible ? 'is-visible' : ''}`}>
          <div className="kora-section-head__copy">
            <p className="kora-eyebrow kora-eyebrow--accent">Сезонный каталог · Лист обжарки</p>
            <h2 className="kora-section-title">Свежие лоты по способу заваривания</h2>
            <p className="kora-section-desc">
              Отмечайте заинтересовавшие пачки прямо в списке — они автоматически попадут в вашу
              заявку на дегустационный сет.
            </p>
          </div>

          <div
            className="kora-filters"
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
                  className={`kora-filter-btn ${active ? 'is-active' : ''}`}
                >
                  <span>{tab.label}</span>
                  <span className="kora-filter-btn__count">{countFor(tab.id)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {selectedLotIds.length > 0 && (
          <div className="kora-selection-bar">
            <span>
              В заявке отмечено: <strong>{selectedLotIds.length}</strong>{' '}
              {selectedLotIds.length === 1
                ? 'лот'
                : selectedLotIds.length < 5
                  ? 'лота'
                  : 'лотов'}
            </span>
            <button
              type="button"
              onClick={onGoToOrder}
              className="kora-btn kora-btn--ink kora-btn--sm"
            >
              Перейти к оформлению
            </button>
          </div>
        )}

        <div className="kora-lot-grid">
          {filteredLots.map((lot, index) => {
            const isSelected = selectedLotIds.includes(lot.id);
            return (
              <article
                key={lot.id}
                className={`reveal kora-lot-row ${isSelected ? 'is-selected' : ''} ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${Math.min(index * 45, 220)}ms` }}
              >
                <div>
                  <div className="kora-lot-row__head">
                    <div className="kora-lot-row__codes">
                      <span className="kora-lot-row__method">{lot.categoryLabel}</span>
                      <span>{lot.batchCode}</span>
                      <span>{lot.process}</span>
                    </div>
                    <span className="kora-lot-row__sca">
                      SCA {lot.scaScore} · {lot.altitude}
                    </span>
                  </div>

                  <h3 className="kora-lot-row__title">{lot.name}</h3>
                  <h4 className="kora-lot-row__origin">{lot.region}</h4>

                  <div className="kora-lot-row__notes">
                    {lot.notes.map((note) => (
                      <span key={note} className="kora-note-tag">
                        {note}
                      </span>
                    ))}
                  </div>

                  <p className="kora-lot-row__desc">{lot.description}</p>

                  <div className="kora-profile">
                    <ProfileMeter
                      label="Кислотность"
                      value={lot.profile.acidity}
                      accent={lot.category !== 'espresso'}
                    />
                    <ProfileMeter label="Сладость" value={lot.profile.sweetness} accent />
                    <ProfileMeter label="Плотность" value={lot.profile.body} />
                  </div>
                </div>

                <div className="kora-lot-row__foot">
                  <div>
                    <p className="kora-lot-row__price">{formatRub(lot.priceRub)}</p>
                    <p className="kora-lot-row__weight">{lot.weightLabel}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLot(lot)}
                    className={`kora-lot-select ${isSelected ? 'is-selected' : ''}`}
                  >
                    {isSelected ? <CheckGlyph /> : <PlusGlyph />}
                    <span>{isSelected ? 'В заявке' : 'Выбрать лот'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
