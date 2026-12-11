import { ArrowRight, CalendarClock, CheckCircle2, PackageCheck, Percent } from 'lucide-react';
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
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
  const summary = calculateSubscription(config);
  const nextRoast = getNextRoastInfo();

  return (
    <section id="subscription" ref={ref} className="border-t border-[#E3D8C8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className={`reveal max-w-2xl ${isVisible ? 'is-visible' : ''}`}>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A5D4E]">
            <Percent className="h-3.5 w-3.5" />
            <span>Кофейная подписка · Постоянная скидка 15%</span>
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#1B1410] sm:text-5xl">
            Свежее зерно приезжает раньше, чем заканчивается пачка
          </h2>
          <p className="mt-3 text-base text-[#57493F]">
            Настройте вес, помол и график под ваш темп. Каждый раз привозим новый сезонный лот в
            выбранном профиле. Поставить на паузу или поменять помол можно в любой момент.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Controls */}
          <div
            className={`reveal space-y-8 rounded-3xl border border-[#E3D8C8] bg-[#FFFDF9] p-6 sm:p-8 lg:col-span-7 ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '60ms' }}
          >
            {/* 1. Profile */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#66584E]">
                01 / Профиль обжарки
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SUBSCRIPTION_PROFILES.map((profile) => {
                  const active = config.profile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => onChange({ ...config, profile: profile.id })}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300 ease-editorial ${
                        active
                          ? 'border-[#1B1410] bg-[#1B1410] text-[#FAF6F0]'
                          : 'border-[#E3D8C8] bg-[#FAF6F0]/70 text-[#1B1410] hover:border-[#1B1410]/40 hover:bg-[#F2EAE0]'
                      }`}
                    >
                      <p className="text-sm font-semibold">{profile.title}</p>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          active ? 'text-[#FAF6F0]/75' : 'text-[#66584E]'
                        }`}
                      >
                        {profile.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Weight */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#66584E]">
                02 / Вес одной доставки
              </p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {SUBSCRIPTION_WEIGHTS.map((weight) => {
                  const active = config.weight === weight.value;
                  return (
                    <button
                      key={weight.value}
                      type="button"
                      onClick={() => onChange({ ...config, weight: weight.value })}
                      className={`cursor-pointer rounded-2xl border px-4 py-4 text-left transition-all duration-300 ease-editorial ${
                        active
                          ? 'border-[#C2592A] bg-[#C2592A]/10 text-[#1B1410] ring-1 ring-[#C2592A]'
                          : 'border-[#E3D8C8] bg-[#FAF6F0]/70 text-[#1B1410] hover:border-[#1B1410]/40 hover:bg-[#F2EAE0]'
                      }`}
                    >
                      <p className="font-serif text-2xl font-semibold leading-none sm:text-3xl">
                        {weight.label}
                      </p>
                      <p className="mt-1.5 text-xs text-[#66584E]">≈ {weight.cups} чашек</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Grind */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#66584E]">
                03 / Помол зерна
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SUBSCRIPTION_GRINDS.map((grind) => {
                  const active = config.grind === grind.id;
                  return (
                    <button
                      key={grind.id}
                      type="button"
                      onClick={() => onChange({ ...config, grind: grind.id })}
                      className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-editorial sm:text-sm ${
                        active
                          ? 'border-[#1B1410] bg-[#1B1410] text-[#FAF6F0]'
                          : 'border-[#E3D8C8] bg-[#FAF6F0]/70 text-[#3A2C23] hover:border-[#1B1410]/40 hover:bg-[#F2EAE0]'
                      }`}
                    >
                      {grind.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Frequency */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#66584E]">
                04 / Частота доставки
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SUBSCRIPTION_FREQUENCIES.map((freq) => {
                  const active = config.frequency === freq.id;
                  return (
                    <button
                      key={freq.id}
                      type="button"
                      onClick={() => onChange({ ...config, frequency: freq.id })}
                      className={`relative cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300 ease-editorial ${
                        active
                          ? 'border-[#1B1410] bg-[#1B1410] text-[#FAF6F0]'
                          : 'border-[#E3D8C8] bg-[#FAF6F0]/70 text-[#1B1410] hover:border-[#1B1410]/40 hover:bg-[#F2EAE0]'
                      }`}
                    >
                      {freq.badge && (
                        <span
                          className={`mb-2 inline-block rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            active
                              ? 'bg-[#C2592A] text-[#FAF6F0]'
                              : 'bg-[#E8EFE9] text-[#4A5D4E]'
                          }`}
                        >
                          {freq.badge}
                        </span>
                      )}
                      <p className="text-sm font-semibold">{freq.label}</p>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#FAF6F0]/70' : 'text-[#66584E]'
                        }`}
                      >
                        {freq.perMonth === 4
                          ? '4 отправки в месяц'
                          : freq.perMonth === 2
                            ? '2 отправки в месяц'
                            : '1 отправка в месяц'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Receipt Summary Card */}
          <aside
            className={`reveal rounded-3xl bg-[#1B1410] p-7 text-[#FAF6F0] shadow-[0_28px_60px_-24px_rgba(27,20,16,0.55)] sm:p-8 lg:sticky lg:top-28 lg:col-span-5 ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C2592A]">
                  Расчёт подписки
                </p>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#FAF6F0]">
                  Ваш кофейный план
                </h3>
              </div>
              <span className="rounded-full border border-[#C2592A]/45 bg-[#C2592A]/18 px-3 py-1 font-mono text-xs font-medium text-[#F5B08F]">
                −15%
              </span>
            </div>

            <dl className="mt-6 space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#FAF6F0]/65">Профиль</dt>
                <dd className="font-medium text-[#FAF6F0]">{summary.profileLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#FAF6F0]/65">Вес и объём</dt>
                <dd className="font-medium text-[#FAF6F0]">
                  {summary.weightLabel} · ~{summary.cups} чашек
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#FAF6F0]/65">Помол</dt>
                <dd className="font-medium text-[#FAF6F0]">{summary.grindLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#FAF6F0]/65">График</dt>
                <dd className="font-medium text-[#FAF6F0]">{summary.frequencyLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-[#FAF6F0]/65">
                  <CalendarClock className="h-3.5 w-3.5 text-[#C2592A]" />
                  <span>Первая обжарка</span>
                </dt>
                <dd className="font-mono text-xs text-[#FAF6F0]">
                  {nextRoast.dayLabel}, {nextRoast.shortDate}
                </dd>
              </div>
            </dl>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-[#FAF6F0]/60">Стоимость доставки</p>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-serif text-4xl font-semibold text-[#FAF6F0]">
                      {formatRub(summary.discountedPrice)}
                    </span>
                    <span className="font-mono text-sm text-[#FAF6F0]/45 line-through">
                      {formatRub(summary.regularPrice)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-[#A5C0A9]">
                    ~{summary.pricePerCup} ₽ / чашка
                  </p>
                  <p className="mt-1 text-xs text-[#FAF6F0]/65">
                    выгода {formatRub(summary.savingsPerDelivery)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-[#FAF6F0]/80">
                <div className="flex items-center gap-2">
                  <PackageCheck className="h-4 w-4 shrink-0 text-[#86A78C]" />
                  <span>
                    {summary.freeShipping
                      ? 'Бесплатная курьерская доставка включена'
                      : 'Бесплатная доставка при выборе от 500 г'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86A78C]" />
                  <span>Экономия за месяц: {formatRub(summary.monthlySavings)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onConfirmSubscription}
              className="group mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C2592A] px-6 py-4 text-sm font-semibold text-[#FAF6F0] transition-all duration-300 ease-editorial hover:bg-[#D46736] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2592A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B1410]"
            >
              <span>Оформить подписку</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
