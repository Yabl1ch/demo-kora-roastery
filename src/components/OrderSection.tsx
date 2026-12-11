import { FormEvent, useState } from 'react';
import {
  COFFEE_LOTS,
  SubscriptionConfig,
  calculateSubscription,
  formatRub,
  getNextRoastInfo,
} from '../data/coffee';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightGlyph, CheckGlyph } from './Icons';

export type OrderMode = 'tasting' | 'subscription';

interface OrderSectionProps {
  mode: OrderMode;
  onModeChange: (mode: OrderMode) => void;
  selectedLotIds: string[];
  subscriptionConfig: SubscriptionConfig;
}

const BREW_METHODS = [
  'Воронка / капельная',
  'Эспрессо / кофемашина',
  'Турка / гейзер',
  'Чашка / френч-пресс',
];

interface SubmittedOrder {
  orderNumber: string;
  name: string;
  contact: string;
  city: string;
  brewMethod: string;
  summaryText: string;
  priceText: string;
}

export function OrderSection({
  mode,
  onModeChange,
  selectedLotIds,
  subscriptionConfig,
}: OrderSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.05);
  const subSummary = calculateSubscription(subscriptionConfig);
  const nextRoast = getNextRoastInfo();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('Москва');
  const [brewMethod, setBrewMethod] = useState(BREW_METHODS[0]);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);

  const selectedLots = COFFEE_LOTS.filter((lot) => selectedLotIds.includes(lot.id));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Напишите, пожалуйста, как к вам обращаться.');
      return;
    }
    if (trimmedContact.length < 4) {
      setError('Укажите телефон или Telegram, чтобы мы подтвердили дату отправки.');
      return;
    }

    setError(null);
    const code = `KR-${Math.floor(4200 + Math.random() * 5500)}`;

    const summaryText =
      mode === 'subscription'
        ? `Подписка: ${subSummary.profileLabel}, ${subSummary.weightLabel}, ${subSummary.grindLabel.toLowerCase()}, ${subSummary.frequencyLabel.toLowerCase()}`
        : selectedLots.length > 0
          ? `Дегустационный набор + выбранные лоты: ${selectedLots.map((l) => l.origin).join(', ')}`
          : 'Дегустационный набор (3 сезонных лота × 100 г)';

    const priceText =
      mode === 'subscription' ? `${formatRub(subSummary.discountedPrice)} / доставка` : '990 ₽';

    setSubmitted({
      orderNumber: code,
      name: trimmedName,
      contact: trimmedContact,
      city: city.trim() || 'Москва',
      brewMethod,
      summaryText,
      priceText,
    });
  };

  return (
    <section id="order" ref={ref} className="kora-order">
      <div className="kora-container kora-order__grid">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="kora-eyebrow kora-eyebrow--accent">Знакомство с обжарней</p>
          <h2 className="kora-section-title">Дегустационный сет или подписка</h2>
          <p className="kora-section-desc">
            Если хочется попробовать разный характер зерна без привязки к килограммовой пачке,
            начните с трёх пачек по 100 г. Этого хватит примерно на двадцать утренних чашек.
          </p>

          <div className="kora-tasting-card">
            <div className="kora-tasting-card__head">
              <div>
                <p className="kora-eyebrow">Стартовый набор · 3 × 100 г</p>
                <h3 className="kora-tasting-card__title">Три вкуса сезона</h3>
              </div>
              <span className="kora-tasting-card__price">990 ₽</span>
            </div>

            <ul className="kora-tasting-card__list">
              <li className="kora-tasting-card__li">
                <span className="kora-tasting-card__check">
                  <CheckGlyph />
                </span>
                <span>Три разных региона из свежей обжарки текущей недели</span>
              </li>
              <li className="kora-tasting-card__li">
                <span className="kora-tasting-card__check">
                  <CheckGlyph />
                </span>
                <span>Помол под ваш способ заваривания или цельное зерно</span>
              </li>
              <li className="kora-tasting-card__li">
                <span className="kora-tasting-card__check">
                  <CheckGlyph />
                </span>
                <span>
                  Ближайшая обжарка — {nextRoast.dayLabel}, {nextRoast.shortDate}
                </span>
              </li>
            </ul>

            {selectedLots.length > 0 && (
              <div className="kora-selected-lots">
                <p className="kora-eyebrow">Отмеченные вами лоты</p>
                <div className="kora-selected-lots__chips">
                  {selectedLots.map((lot) => (
                    <span key={lot.id} className="kora-note-tag">
                      {lot.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={`reveal kora-form-box ${isVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '70ms' }}
        >
          {submitted ? (
            <div role="status" aria-live="polite">
              <p className="kora-eyebrow kora-eyebrow--accent">
                Заявка записана · #{submitted.orderNumber}
              </p>
              <h3 className="kora-success__title">
                Спасибо, {submitted.name}. Поставили ваш заказ в план обжарки
              </h3>
              <p className="kora-success__lead">
                Это интерактивный прототип из портфолио — оплата не списывается. В реальном магазине
                на контакт {submitted.contact} пришло бы письмо с трек-номером сразу после отгрузки.
              </p>

              <dl className="kora-success__summary">
                <div className="kora-success__row">
                  <dt>Состав</dt>
                  <dd>{submitted.summaryText}</dd>
                </div>
                <div className="kora-success__row">
                  <dt>Заваривание</dt>
                  <dd>{submitted.brewMethod}</dd>
                </div>
                <div className="kora-success__row">
                  <dt>Город и обжарка</dt>
                  <dd>
                    {submitted.city} · {nextRoast.dayLabel}, {nextRoast.shortDate}
                  </dd>
                </div>
                <div className="kora-success__row kora-success__row--total">
                  <dt>Итого</dt>
                  <dd className="kora-success__price">{submitted.priceText}</dd>
                </div>
              </dl>

              <div className="kora-success__reset">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setError(null);
                  }}
                  className="kora-btn kora-btn--ghost kora-btn--sm"
                >
                  Изменить параметры заказа
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="kora-mode-switch" role="tablist" aria-label="Тип заказа">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'tasting'}
                  onClick={() => onModeChange('tasting')}
                  className={`kora-mode-switch__btn ${mode === 'tasting' ? 'is-active' : ''}`}
                >
                  Дегустационный сет
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'subscription'}
                  onClick={() => onModeChange('subscription')}
                  className={`kora-mode-switch__btn ${mode === 'subscription' ? 'is-active' : ''}`}
                >
                  Подписка ({formatRub(subSummary.discountedPrice)})
                </button>
              </div>

              {mode === 'subscription' && (
                <div className="kora-sub-banner">
                  <strong>Ваш план:</strong> {subSummary.profileLabel} · {subSummary.weightLabel} ·{' '}
                  {subSummary.grindLabel} · {subSummary.frequencyLabel} (
                  {formatRub(subSummary.discountedPrice)})
                </div>
              )}

              <div className="kora-field-grid kora-field-grid--2">
                <div className="kora-field">
                  <label htmlFor="order-name" className="kora-label">
                    Имя
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Алексей"
                    autoComplete="name"
                    required
                    className="kora-input"
                  />
                </div>

                <div className="kora-field">
                  <label htmlFor="order-contact" className="kora-label">
                    Телефон или Telegram
                  </label>
                  <input
                    id="order-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="@username или номер телефона"
                    autoComplete="tel"
                    required
                    className="kora-input"
                  />
                </div>
              </div>

              <div className="kora-field kora-field--spaced">
                <label htmlFor="order-city" className="kora-label">
                  Город доставки
                </label>
                <input
                  id="order-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Москва, Санкт-Петербург, Екатеринбург..."
                  className="kora-input"
                />
              </div>

              <div className="kora-field kora-field--spaced">
                <span className="kora-label">Как вы завариваете кофе дома?</span>
                <div className="kora-pill-row">
                  {BREW_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setBrewMethod(method)}
                      className={`kora-pill-btn ${brewMethod === method ? 'is-active' : ''}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="kora-field kora-field--spaced">
                <label htmlFor="order-comment" className="kora-label">
                  Пожелания по вкусу <span className="kora-label__opt">(необязательно)</span>
                </label>
                <textarea
                  id="order-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Например: люблю более сладкий и мягкий фильтр, без резкой кислотности"
                  className="kora-textarea"
                />
              </div>

              {error && (
                <p role="alert" className="kora-form-error">
                  {error}
                </p>
              )}

              <div className="kora-form-foot">
                <button type="submit" className="kora-btn kora-btn--primary">
                  <span>
                    {mode === 'subscription'
                      ? 'Оформить подписку'
                      : 'Заказать дегустационный сет'}
                  </span>
                  <ArrowRightGlyph />
                </button>
                <span className="kora-form-disclaimer">Оплата не требуется — учебное демо</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
