import { useState } from 'react';
import { COFFEE_LOTS, HERO_FEATURED_IDS, getNextRoastInfo } from '../data/coffee';
import { ArrowRightGlyph } from './Icons';

interface HeroProps {
  onNavigate: (target: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const featuredLots = HERO_FEATURED_IDS.map(
    (id) => COFFEE_LOTS.find((lot) => lot.id === id) ?? COFFEE_LOTS[0]
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLot = featuredLots[activeIndex];
  const nextRoast = getNextRoastInfo();

  return (
    <section id="top" className="kora-hero">
      <div className="kora-container kora-hero__grid">
        {/* Left literary column */}
        <div>
          <div className="hero-reveal kora-hero__meta" style={{ animationDelay: '0ms' }}>
            <span className="kora-hero__meta-tag">Партия № 048</span>
            <span className="kora-hero__meta-sep" aria-hidden="true">
              /
            </span>
            <span>
              Ближайшая обжарка — {nextRoast.dayLabel}, {nextRoast.shortDate}
            </span>
          </div>

          <h1 className="hero-reveal kora-hero__title" style={{ animationDelay: '55ms' }}>
            Свежая обжарка, в которой слышно <em>ягоды</em>, а не уголь
          </h1>

          <p className="hero-reveal kora-hero__lead" style={{ animationDelay: '110ms' }}>
            Обжариваем сезонный спешелти-кофе небольшими партиями дважды в неделю. Подбираем зерно
            под ваш способ заваривания — от керамической воронки до домашнего рожка — и отправляем
            в течение суток после ростера.
          </p>

          <p className="hero-reveal kora-hero__note" style={{ animationDelay: '140ms' }}>
            На каждой пачке указаны дата обжарки, высота плантации и короткий рецепт.
          </p>

          <div className="hero-reveal kora-hero__actions" style={{ animationDelay: '175ms' }}>
            <button
              type="button"
              onClick={() => onNavigate('#catalog')}
              className="kora-btn kora-btn--primary"
            >
              <span>Выбрать свой лот</span>
              <ArrowRightGlyph />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#subscription')}
              className="kora-btn kora-btn--ghost"
            >
              <span>Собрать подписку −15%</span>
            </button>
          </div>

          <dl className="hero-reveal kora-hero__facts" style={{ animationDelay: '220ms' }}>
            <div>
              <dt className="kora-hero__fact-label">Оценка SCA</dt>
              <dd className="kora-hero__fact-val">85–88.5</dd>
              <p className="kora-hero__fact-desc">сезонные микролоты</p>
            </div>
            <div>
              <dt className="kora-hero__fact-label">Отправка</dt>
              <dd className="kora-hero__fact-val">24 часа</dd>
              <p className="kora-hero__fact-desc">после остывания</p>
            </div>
            <div>
              <dt className="kora-hero__fact-label">Подписка</dt>
              <dd className="kora-hero__fact-val kora-hero__fact-val--accent">−15%</dd>
              <p className="kora-hero__fact-desc">пауза в один клик</p>
            </div>
          </dl>
        </div>

        {/* Right art-book photographic plate + freshness index */}
        <div className="hero-reveal kora-plate" style={{ animationDelay: '130ms' }}>
          <figure className="kora-plate__figure">
            <div className="kora-plate__frame">
              <img
                src="./images/pourover.jpg"
                alt="Заваривание светлого фильтр-кофе в керамической воронке V60 на дубовом столе"
                className="kora-plate__img"
              />
            </div>
            <figcaption className="kora-plate__caption">
              <span>Утренний пролив V60 · 15 г зерна на 250 мл воды при 93 °C</span>
              <span className="kora-plate__caption-code">Лист 01</span>
            </figcaption>
          </figure>

          <div className="kora-freshness">
            <div className="kora-freshness__top">
              <span className="kora-eyebrow">Свежая партия</span>
              <div
                className="kora-freshness__tabs"
                role="tablist"
                aria-label="Переключить текущий лот"
              >
                {featuredLots.map((lot, idx) => (
                  <button
                    key={lot.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                    className={`kora-freshness__tab ${idx === activeIndex ? 'is-active' : ''}`}
                  >
                    {lot.origin}
                  </button>
                ))}
              </div>
            </div>

            <div className="kora-freshness__body">
              <h2 className="kora-freshness__lot-title">{activeLot.name}</h2>
              <p className="kora-freshness__lot-notes">
                {activeLot.notes.join(' · ')} — {activeLot.process.toLowerCase()},{' '}
                {activeLot.altitude}
              </p>
              <div className="kora-freshness__status">
                <span className="kora-freshness__batch">
                  {activeLot.batchCode} · SCA {activeLot.scaScore}
                </span>
                <span className="kora-freshness__rest">
                  Осталось {activeLot.remainingPacks} пачек · пик вкуса на 5-й день
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
