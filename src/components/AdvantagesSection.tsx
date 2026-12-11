import { BookOpen, Flame, Sprout, Truck } from 'lucide-react';
import { ROASTERY_ADVANTAGES } from '../data/coffee';
import { useReveal } from '../hooks/useReveal';

const ADVANTAGE_ICONS = {
  roaster: Flame,
  harvest: Sprout,
  dispatch: Truck,
  recipe: BookOpen,
} as const;

export function AdvantagesSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="advantages"
      ref={ref}
      className="border-y border-[#E3D8C8] bg-[#F2EAE0] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className={`reveal flex flex-col justify-between gap-4 md:flex-row md:items-end ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C2592A]">
              Как устроена обжарня
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#1B1410] sm:text-5xl">
              Четыре правила нашей работы
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57493F]">
            Без сложных легенд — только прозрачные партии, честная дата обжарки на пачке и стабильный
            результат в вашей чашке.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROASTERY_ADVANTAGES.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[item.id];
            return (
              <div
                key={item.id}
                className={`reveal flex flex-col justify-between rounded-3xl border border-[#E3D8C8] bg-[#FFFDF9] p-6 transition-all duration-400 ease-editorial hover:-translate-y-1 hover:border-[#C2592A]/45 ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF6F0] border border-[#E3D8C8] text-[#C2592A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#9C8B7A]">{item.index}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#1B1410]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57493F]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
