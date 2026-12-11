import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Flame, Mountain, Sparkles } from 'lucide-react';
import { COFFEE_LOTS, HERO_FEATURED_IDS, getNextRoastInfo } from '../data/coffee';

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
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-14 lg:flex lg:min-h-[calc(100dvh-5rem)] lg:items-center lg:py-12"
    >
      {/* Subtle static warm radial ambiance (no rotation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[520px] w-[520px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(194,89,42,0.12) 0%, rgba(74,93,78,0.08) 48%, rgba(250,246,240,0) 72%)',
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div
            className="hero-reveal inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E3D8C8] bg-[#FFFDF9] px-4 py-2 text-xs text-[#3A2C23] shadow-xs"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-2 w-2 rounded-full bg-[#4A5D4E]" aria-hidden="true" />
            <span className="font-mono uppercase tracking-[0.14em] text-[#4A5D4E]">
              Партия №048
            </span>
            <span className="text-[#C7B9A5]" aria-hidden="true">
              /
            </span>
            <span className="font-medium">
              Ближайшая обжарка — {nextRoast.dayLabel}, {nextRoast.shortDate}
            </span>
          </div>

          <h1
            className="hero-reveal mt-7 font-serif text-[44px] font-semibold leading-[1.03] tracking-[-0.02em] text-[#1B1410] sm:text-[60px] xl:text-[74px]"
            style={{ animationDelay: '55ms' }}
          >
            Свежая обжарка, в которой слышно{' '}
            <span className="italic font-medium text-[#C2592A]">ягоды</span>, а не уголь
          </h1>

          <p
            className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-[#57493F] sm:text-lg"
            style={{ animationDelay: '110ms' }}
          >
            Обжариваем сезонные микролоты небольшими партиями дважды в неделю. Подберём зерно под
            воронку, турку или домашний эспрессо и отправим в течение суток после ростера.
          </p>

          <div
            className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '165ms' }}
          >
            <button
              type="button"
              onClick={() => onNavigate('#catalog')}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C2592A] px-7 py-4 text-sm font-semibold text-[#FAF6F0] shadow-[0_12px_28px_-10px_rgba(194,89,42,0.55)] transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-[#A3461D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2592A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
            >
              <span>Выбрать свой лот</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#subscription')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1B1410]/20 bg-[#FFFDF9] px-6 py-4 text-sm font-semibold text-[#1B1410] transition-all duration-300 ease-editorial hover:border-[#1B1410] hover:bg-[#F2EAE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B1410]"
            >
              <span>Собрать подписку −15%</span>
              <ArrowDownRight className="h-4 w-4 text-[#C2592A] transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>

          {/* Editorial proof strip */}
          <dl
            className="hero-reveal mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-[#E3D8C8] pt-7"
            style={{ animationDelay: '220ms' }}
          >
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#66584E]">
                Оценка SCA
              </dt>
              <dd className="mt-1.5 font-serif text-2xl font-semibold text-[#1B1410] sm:text-3xl">
                85–88.5
              </dd>
              <p className="mt-0.5 text-xs text-[#66584E]">отборные микролоты</p>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#66584E]">
                Отправка
              </dt>
              <dd className="mt-1.5 font-serif text-2xl font-semibold text-[#1B1410] sm:text-3xl">
                24 часа
              </dd>
              <p className="mt-0.5 text-xs text-[#66584E]">после обжарки</p>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#66584E]">
                Подписка
              </dt>
              <dd className="mt-1.5 font-serif text-2xl font-semibold text-[#C2592A] sm:text-3xl">
                −15%
              </dd>
              <p className="mt-0.5 text-xs text-[#66584E]">пауза в один клик</p>
            </div>
          </dl>
        </div>

        {/* Right visual composition: craft specialty bag + freshness card */}
        <div
          className="hero-reveal relative flex flex-col items-center lg:col-span-5"
          style={{ animationDelay: '140ms' }}
        >
          <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center pt-5 pb-2">
            {/* Soft warm architectural backdrop panel */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-16 top-7 rounded-[32px] border border-[#E3D8C8] bg-[#F2EAE0]/80"
            >
              {/* Decorative subtle topographic contour SVG */}
              <svg
                className="h-full w-full opacity-[0.14]"
                viewBox="0 0 400 460"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M-30 95C45 65 135 120 220 95C305 70 355 25 430 55"
                  stroke="#1B1410"
                  strokeWidth="1"
                />
                <path
                  d="M-20 145C70 115 150 165 245 135C340 105 375 75 435 100"
                  stroke="#1B1410"
                  strokeWidth="1"
                />
                <path
                  d="M-30 345C60 315 145 365 250 335C355 305 380 275 440 295"
                  stroke="#1B1410"
                  strokeWidth="1"
                />
                <path
                  d="M-20 395C85 370 165 415 270 385C375 355 395 330 440 350"
                  stroke="#1B1410"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Top-right floating elevation & harvest tag */}
            <div className="absolute right-0 top-1 z-20 flex items-center gap-2 rounded-2xl border border-[#E3D8C8] bg-[#FFFDF9] px-3.5 py-2.5 shadow-[0_14px_30px_-14px_rgba(27,20,16,0.22)] sm:-right-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#4A5D4E]">
                <Mountain className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66584E]">
                  Высота · SCA {activeLot.scaScore}
                </p>
                <p className="text-xs font-semibold text-[#1B1410]">{activeLot.altitude}</p>
              </div>
            </div>

            {/* Standing Craft Coffee Pouch */}
            <div className="relative z-10 mt-5 w-[276px] sm:w-[300px]">
              {/* Ground shadow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full bg-[#1B1410]/20 blur-xl"
              />

              {/* Pouch body */}
              <div
                className="relative overflow-hidden rounded-t-[18px] rounded-b-[28px] border border-black/15 shadow-[0_28px_50px_-20px_rgba(27,20,16,0.42)] transition-colors duration-500 ease-editorial"
                style={{ backgroundColor: activeLot.pouchColor }}
              >
                {/* Top heat-seal crimp bar */}
                <div className="relative flex h-7 items-center justify-between border-b border-white/10 bg-black/15 px-3">
                  <span className="h-1.5 w-2.5 rounded-r-full bg-[#F2EAE0]/80" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/55">
                    KORA · FRESH ROAST
                  </span>
                  <span className="h-1.5 w-2.5 rounded-l-full bg-[#F2EAE0]/80" aria-hidden="true" />
                </div>

                {/* Pouch sheen and side gusset shading */}
                <div aria-hidden="true" className="coffee-pouch-sheen pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="coffee-pouch-gusset-left pointer-events-none absolute inset-y-0 left-0 w-7"
                />
                <div
                  aria-hidden="true"
                  className="coffee-pouch-gusset-right pointer-events-none absolute inset-y-0 right-0 w-8"
                />

                {/* Degassing valve SVG */}
                <div className="relative z-10 flex justify-center pt-4 pb-3">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="opacity-65"
                  >
                    <circle cx="12" cy="12" r="9.5" stroke="#FAF6F0" strokeWidth="1" strokeOpacity="0.45" />
                    <circle cx="12" cy="12" r="4.5" fill="#0F0B09" fillOpacity="0.45" />
                    <circle cx="10.5" cy="12" r="0.8" fill="#FAF6F0" fillOpacity="0.7" />
                    <circle cx="13.5" cy="12" r="0.8" fill="#FAF6F0" fillOpacity="0.7" />
                    <circle cx="12" cy="10.5" r="0.8" fill="#FAF6F0" fillOpacity="0.7" />
                    <circle cx="12" cy="13.5" r="0.8" fill="#FAF6F0" fillOpacity="0.7" />
                  </svg>
                </div>

                {/* Adhered cream paper editorial label */}
                <div className="relative z-10 mx-4 mb-6 rounded-xl border border-[#1B1410]/10 bg-[#FAF6F0] p-4 text-[#1B1410] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center justify-between border-b border-[#E3D8C8] pb-2">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#66584E]">
                      {activeLot.batchCode}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#FAF6F0] transition-colors duration-500"
                      style={{ backgroundColor: activeLot.accentColor }}
                    >
                      {activeLot.categoryLabel}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#66584E]">
                    {activeLot.origin} · {activeLot.process}
                  </p>
                  <h2 className="mt-1 font-serif text-[23px] font-semibold leading-[1.1] text-[#1B1410]">
                    {activeLot.name}
                  </h2>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeLot.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-md bg-[#F2EAE0] px-2 py-0.5 text-[11px] font-medium text-[#3A2C23]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Mini roast curve */}
                  <div className="mt-4 rounded-lg border border-[#E3D8C8]/90 bg-[#FFFDF9] px-3 py-2">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-[#66584E]">
                      <span>Профиль обжарки</span>
                      <span>204°C · 09:42</span>
                    </div>
                    <svg
                      viewBox="0 0 140 42"
                      className="mt-1.5 h-8 w-full overflow-visible"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="38" x2="140" y2="38" stroke="#E3D8C8" strokeWidth="1" />
                      <line
                        x1="0"
                        y1="20"
                        x2="140"
                        y2="20"
                        stroke="#E3D8C8"
                        strokeWidth="1"
                        strokeDasharray="2 3"
                      />
                      <path
                        d={activeLot.roastCurvePath}
                        stroke={activeLot.accentColor}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-editorial"
                      />
                      <circle cx="94" cy="9" r="3" fill="#C2592A" />
                    </svg>
                  </div>

                  <div className="mt-3.5 flex items-end justify-between border-t border-[#E3D8C8] pt-2.5">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#66584E]">
                        Нетто
                      </p>
                      <p className="font-mono text-xs font-medium text-[#1B1410]">
                        {activeLot.weightLabel}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#66584E]">
                        Обжарня
                      </p>
                      <p className="font-serif text-sm font-semibold tracking-wide text-[#1B1410]">
                        KORA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-left overlapping Freshness Card */}
            <div className="relative z-20 -mt-5 self-start rounded-2xl border border-[#E3D8C8] bg-[#FFFDF9] p-4 shadow-[0_18px_36px_-14px_rgba(27,20,16,0.22)] sm:-ml-5 sm:w-[276px]">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C2592A]/12 text-[#C2592A]">
                  <Flame className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold text-[#1B1410]">Обжарено сегодня в 08:30</p>
                  </div>
                  <p className="mt-0.5 text-xs text-[#66584E]">
                    Пик вкуса — через 4–7 дней дегазации
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E8EFE9] px-2.5 py-1 text-[11px] font-medium text-[#4A5D4E]">
                    <Sparkles className="h-3 w-3" />
                    <span>Осталось {activeLot.remainingPacks} пачек в партии</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive preview switcher */}
            <div
              className="relative z-20 mt-6 flex items-center gap-1.5 rounded-full border border-[#E3D8C8] bg-[#FFFDF9] p-1 shadow-[0_10px_24px_-14px_rgba(27,20,16,0.25)]"
              role="tablist"
              aria-label="Переключить пачку на витрине"
            >
              {featuredLots.map((lot, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={lot.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ease-editorial ${
                      isSelected
                        ? 'bg-[#1B1410] text-[#FAF6F0]'
                        : 'text-[#57493F] hover:bg-[#F2EAE0] hover:text-[#1B1410]'
                    }`}
                  >
                    {lot.origin}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
