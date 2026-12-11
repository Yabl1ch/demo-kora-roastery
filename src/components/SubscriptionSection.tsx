import {
  SUBSCRIPTION_FREQUENCIES,
  SUBSCRIPTION_GRINDS,
  SUBSCRIPTION_PROFILES,
  SUBSCRIPTION_WEIGHTS,
  SubscriptionConfig,
  calculateSubscription,
  formatRub,
  getNextRoastInfo,
} from '../data/coffee';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightGlyph } from './Icons';

interface SubscriptionSectionProps {
  config: SubscriptionConfig;
  onChange: (next: SubscriptionConfig) => void;
  onConfirmSubscription: () => void;
}

export function SubscriptionSection({
  config,
  onChange,
  onConfirmSubscription,
}: SubscriptionSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.06);
  const summary = calculateSubscription(config);
  const nextRoast = getNextRoastInfo();

  return (
    <section id="subscription" ref={ref} className="kora-sub">
      <div className="kora-container">
        <div className={`reveal kora-sub__intro ${isVisible ? 'is-visible' : ''}`}>
          <p className="kora-eyebrow kora-eyebrow--accent">
            Кофейная подписка · Постоянная скидка 15%
          </p>
          <h2 className="kora-section-title">
            Свежее зерно приезжает раньше, чем заканчивается пачка
          </h2>
          <p className="kora-section-desc">
            Соберите график под свой расход кофе. К каждой доставке мы подбираем новый сезонный
            микролот в выбранном вами профиле, а паузу или смену помола можно включить одним
            сообщением.
          </p>
        </div>

        <div className="kora-sub__grid">
          <div
            className={`reveal kora-calc ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '55ms' }}
          >
            <div>
              <h3 className="kora-calc__step-label">01 / Профиль вкуса</h3>
              <div className="kora-choice-grid kora-choice-grid--3">
                {SUBSCRIPTION_PROFILES.map((profile) => {
                  const active = config.profile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => onChange({ ...config, profile: profile.id })}
                      className={`kora-choice-card ${active ? 'is-active' : ''}`}
                    >
                      <p className="kora-choice-card__title">{profile.title}</p>
                      <p className="kora-choice-card__sub">{profile.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="kora-calc__step-label">02 / Вес одной посылки</h3>
              <div className="kora-choice-grid kora-choice-grid--weights">
                {SUBSCRIPTION_WEIGHTS.map((weight) => {
                  const active = config.weight === weight.value;
                  return (
                    <button
                      key={weight.value}
                      type="button"
                      onClick={() => onChange({ ...config, weight: weight.value })}
                      className={`kora-choice-card kora-choice-card--accent ${
                        active ? 'is-active' : ''
                      }`}
                    >
                      <p className="kora-choice-card__serif">{weight.label}</p>
                      <p className="kora-choice-card__sub">≈ {weight.cups} чашек</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="kora-calc__step-label">03 / Помол</h3>
              <div className="kora-pill-row">
                {SUBSCRIPTION_GRINDS.map((grind) => {
                  const active = config.grind === grind.id;
                  return (
                    <button
                      key={grind.id}
                      type="button"
                      onClick={() => onChange({ ...config, grind: grind.id })}
                      className={`kora-pill-btn ${active ? 'is-active' : ''}`}
                    >
                      {grind.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="kora-calc__step-label">04 / Периодичность</h3>
              <div className="kora-choice-grid kora-choice-grid--3">
                {SUBSCRIPTION_FREQUENCIES.map((freq) => {
                  const active = config.frequency === freq.id;
                  return (
                    <button
                      key={freq.id}
                      type="button"
                      onClick={() => onChange({ ...config, frequency: freq.id })}
                      className={`kora-choice-card ${active ? 'is-active' : ''}`}
                    >
                      <p className="kora-choice-card__title">{freq.label}</p>
                      <p className="kora-choice-card__sub">{freq.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside
            className={`reveal kora-receipt ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '110ms' }}
          >
            <div className="kora-receipt__head">
              <div>
                <p className="kora-eyebrow kora-eyebrow--accent">Расчёт подписки</p>
                <h3 className="kora-receipt__title">Ваш кофейный план</h3>
              </div>
              <span className="kora-receipt__discount">−15%</span>
            </div>

            <dl className="kora-receipt__list">
              <div className="kora-receipt__row">
                <dt>Профиль</dt>
                <dd>{summary.profileLabel}</dd>
              </div>
              <div className="kora-receipt__row">
                <dt>Вес и объём</dt>
                <dd>
                  {summary.weightLabel} · ~{summary.cups} чашек
                </dd>
              </div>
              <div className="kora-receipt__row">
                <dt>Помол</dt>
                <dd>{summary.grindLabel}</dd>
              </div>
              <div className="kora-receipt__row">
                <dt>График</dt>
                <dd>{summary.frequencyLabel}</dd>
              </div>
              <div className="kora-receipt__row">
                <dt>Первая обжарка</dt>
                <dd>
                  {nextRoast.dayLabel}, {nextRoast.shortDate}
                </dd>
              </div>
            </dl>

            <div className="kora-receipt__total">
              <div>
                <span className="kora-receipt__price">{formatRub(summary.discountedPrice)}</span>
                <span className="kora-receipt__old">{formatRub(summary.regularPrice)}</span>
              </div>
              <div className="kora-receipt__per-cup">
                ~{summary.pricePerCup} ₽ / чашка
                <br />
                выгода {formatRub(summary.savingsPerDelivery)}
              </div>
            </div>

            <div className="kora-receipt__perks">
              <p>
                {summary.freeShipping
                  ? 'Бесплатная курьерская доставка уже включена в план.'
                  : 'Бесплатная доставка включается при выборе от 500 г.'}
              </p>
              <p>Экономия за месяц: {formatRub(summary.monthlySavings)}.</p>
            </div>

            <div className="kora-receipt__cta">
              <button
                type="button"
                onClick={onConfirmSubscription}
                className="kora-btn kora-btn--primary kora-btn--full"
              >
                <span>Оформить подписку</span>
                <ArrowRightGlyph />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
