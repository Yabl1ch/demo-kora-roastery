import { FormEvent, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Coffee, RotateCcw, Sparkles } from 'lucide-react';
import {
  COFFEE_LOTS,
  SubscriptionConfig,
  calculateSubscription,
  formatRub,
  getNextRoastInfo,
} from '../data/coffee';
import { useReveal } from '../hooks/useReveal';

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
  mode: OrderMode;
  summaryText: string;
  priceText: string;
}

export function OrderSection({
  mode,
  onModeChange,
  selectedLotIds,
  subscriptionConfig,
}: OrderSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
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
      setError('Напишите, как к вам обращаться.');
      return;
    }
    if (trimmedContact.length < 4) {
      setError('Укажите телефон или Telegram, чтобы мы подтвердили дату обжарки.');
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
      mode === 'subscription'
        ? `${formatRub(subSummary.discountedPrice)} / доставка`
        : '990 ₽';

    setSubmitted({
      orderNumber: code,
      name: trimmedName,
      contact: trimmedContact,
      city: city.trim() || 'Москва',
      brewMethod,
      mode,
      summaryText,
      priceText,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setError(null);
  };

  return (
    <section id="order" ref={ref} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial column */}
          <div className={`reveal lg:col-span-5 ${isVisible ? 'is-visible' : ''}`}>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C2592A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Начать знакомство с обжарней</span>
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#1B1410] sm:text-5xl">
              Закажите дегустационный сет или подписку
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57493F]">
              Не уверены, с какого зерна начать? Соберите стартовый набор из трёх пачек по 100 г —
              положим разные страны и карточки с рецептами, чтобы вы нашли свой профиль вкуса.
            </p>

            {/* Tasting set preview box */}
            <div className="mt-8 rounded-3xl border border-[#E3D8C8] bg-[#FFFDF9] p-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#EFE7DB] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5D4E]">
                    Стартовый сет · 3 × 100 г
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#1B1410]">
                    Три вкуса сезона
                  </p>
                </div>
                <p className="font-serif text-3xl font-semibold text-[#C2592A]">990 ₽</p>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[#3A2C23]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5D4E]" />
                  <span>300 г свежеобжаренного спешелти — хватит на 18–20 чашек</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5D4E]" />
                  <span>Помол под ваш способ заваривания или цельное зерно</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5D4E]" />
                  <span>
                    Ближайшая обжарка — {nextRoast.dayLabel}, {nextRoast.shortDate}
                  </span>
                </li>
              </ul>

              {selectedLots.length > 0 && (
                <div className="mt-5 rounded-2xl bg-[#FAF6F0] p-4 border border-[#E3D8C8]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66584E]">
                    Отмеченные вами лоты из каталога
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedLots.map((lot) => (
                      <span
                        key={lot.id}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] border border-[#E3D8C8] px-2.5 py-1 text-xs font-medium text-[#1B1410]"
                      >
                        <Coffee className="h-3 w-3 text-[#C2592A]" />
                        {lot.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right interactive form card */}
          <div
            className={`reveal rounded-3xl border border-[#E3D8C8] bg-[#FFFDF9] p-6 shadow-[0_24px_48px_-28px_rgba(27,20,16,0.2)] sm:p-9 lg:col-span-7 ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '80ms' }}
          >
            {submitted ? (
              <div className="py-4" role="status" aria-live="polite">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFE9] text-[#4A5D4E]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#4A5D4E]">
                  Заявка принята · #{submitted.orderNumber}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1B1410] sm:text-4xl">
                  Спасибо, {submitted.name}! Записали заказ на ближайшую обжарку
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57493F]">
                  Это демонстрационная форма для портфолио — реальное списание не выполняется. В
                  рабочем магазине на указанный контакт ({submitted.contact}) пришло бы подтверждение
                  с трек-номером.
                </p>

                <dl className="mt-6 space-y-3 rounded-2xl border border-[#E3D8C8] bg-[#FAF6F0] p-5 text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-[#66584E]">Состав</dt>
                    <dd className="font-medium text-[#1B1410] text-right">{submitted.summaryText}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-[#66584E]">Заваривание</dt>
                    <dd className="font-medium text-[#1B1410]">{submitted.brewMethod}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-[#66584E]">Город и обжарка</dt>
                    <dd className="font-medium text-[#1B1410]">
                      {submitted.city} · {nextRoast.dayLabel}, {nextRoast.shortDate}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 border-t border-[#E3D8C8] pt-3">
                    <dt className="text-[#66584E]">Итого</dt>
                    <dd className="font-serif text-xl font-semibold text-[#C2592A]">
                      {submitted.priceText}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1B1410]/20 px-5 py-3 text-sm font-semibold text-[#1B1410] transition-colors hover:border-[#1B1410] hover:bg-[#F2EAE0]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Изменить или оформить ещё раз</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Mode switcher */}
                <div
                  className="grid grid-cols-2 gap-1.5 rounded-full border border-[#E3D8C8] bg-[#FAF6F0] p-1"
                  role="tablist"
                  aria-label="Тип заказа"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'tasting'}
                    onClick={() => onModeChange('tasting')}
                    className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-editorial sm:text-sm ${
                      mode === 'tasting'
                        ? 'bg-[#1B1410] text-[#FAF6F0]'
                        : 'text-[#57493F] hover:text-[#1B1410]'
                    }`}
                  >
                    Дегустационный сет
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'subscription'}
                    onClick={() => onModeChange('subscription')}
                    className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-editorial sm:text-sm ${
                      mode === 'subscription'
                        ? 'bg-[#1B1410] text-[#FAF6F0]'
                        : 'text-[#57493F] hover:text-[#1B1410]'
                    }`}
                  >
                    Подписка ({formatRub(subSummary.discountedPrice)})
                  </button>
                </div>

                {mode === 'subscription' && (
                  <div className="mt-5 rounded-2xl border border-[#4A5D4E]/25 bg-[#E8EFE9]/60 px-4 py-3 text-xs text-[#2B392E]">
                    <span className="font-semibold">Выбранный план:</span> {subSummary.profileLabel}{' '}
                    · {subSummary.weightLabel} · {subSummary.grindLabel} ·{' '}
                    {subSummary.frequencyLabel} ({formatRub(subSummary.discountedPrice)})
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57493F]"
                    >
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
                      className="mt-2 w-full rounded-xl border border-[#E3D8C8] bg-[#FAF6F0] px-4 py-3.5 text-sm text-[#1B1410] placeholder:text-[#9C8B7A] transition-colors focus:border-[#C2592A] focus:bg-[#FFFDF9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-contact"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57493F]"
                    >
                      Телефон или Telegram
                    </label>
                    <input
                      id="order-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+7 999 000-00-00 или @nick"
                      autoComplete="tel"
                      required
                      className="mt-2 w-full rounded-xl border border-[#E3D8C8] bg-[#FAF6F0] px-4 py-3.5 text-sm text-[#1B1410] placeholder:text-[#9C8B7A] transition-colors focus:border-[#C2592A] focus:bg-[#FFFDF9] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="order-city"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57493F]"
                  >
                    Город доставки
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Москва, Санкт-Петербург, Екатеринбург..."
                    className="mt-2 w-full rounded-xl border border-[#E3D8C8] bg-[#FAF6F0] px-4 py-3.5 text-sm text-[#1B1410] placeholder:text-[#9C8B7A] transition-colors focus:border-[#C2592A] focus:bg-[#FFFDF9] focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#57493F]">
                    Как вы обычно завариваете кофе?
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BREW_METHODS.map((method) => {
                      const active = brewMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setBrewMethod(method)}
                          className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                            active
                              ? 'border-[#C2592A] bg-[#C2592A]/12 text-[#A3461D]'
                              : 'border-[#E3D8C8] bg-[#FAF6F0] text-[#57493F] hover:border-[#1B1410]/40'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="order-comment"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#57493F]"
                  >
                    Пожелания по вкусу{' '}
                    <span className="font-normal normal-case tracking-normal text-[#9C8B7A]">
                      (необязательно)
                    </span>
                  </label>
                  <textarea
                    id="order-comment"
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Например: люблю послаще, без сильной кислинки, под молоко"
                    className="mt-2 w-full resize-none rounded-xl border border-[#E3D8C8] bg-[#FAF6F0] px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#9C8B7A] transition-colors focus:border-[#C2592A] focus:bg-[#FFFDF9] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-[#C2592A]/35 bg-[#C2592A]/10 px-4 py-2.5 text-xs font-medium text-[#A3461D]"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C2592A] px-7 py-4 text-sm font-semibold text-[#FAF6F0] shadow-[0_12px_28px_-10px_rgba(194,89,42,0.5)] transition-all duration-300 ease-editorial hover:bg-[#A3461D]"
                  >
                    <span>
                      {mode === 'subscription'
                        ? 'Оформить подписку'
                        : 'Заказать дегустационный сет'}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                  </button>

                  <p className="text-xs text-[#7D6E62]">
                    Оплата не требуется — это интерактивное демо.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
