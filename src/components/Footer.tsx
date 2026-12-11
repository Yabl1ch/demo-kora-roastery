import { Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E3D8C8] bg-[#F2EAE0]/65 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B1410] text-[#FAF6F0]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M12 3C9.2 6.8 9.2 17.2 12 21"
                    stroke="#C2592A"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                </svg>
              </span>
              <div className="leading-none">
                <p className="font-serif text-xl font-semibold tracking-[0.06em] text-[#1B1410]">
                  KORA ROASTERY
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#66584E]">
                  Specialty Coffee Roasters
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#57493F]">
              Небольшая обжарня спешелти-кофе и подписка на свежее зерно. Жарим по вторникам и
              пятницам, отправляем по всей стране.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#66584E]">Разделы</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3A2C23]">
              {[
                { label: 'Каталог лотов', href: '#catalog' },
                { label: 'Калькулятор подписки', href: '#subscription' },
                { label: 'О производстве', href: '#advantages' },
                { label: 'Дегустационный набор', href: '#order' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="transition-colors hover:text-[#C2592A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#66584E]">
              Демо-контакты обжарни
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#3A2C23]">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C2592A]" />
                <span>ул. Хлебозаводская, 14, цех №3 (пн–сб, 10:00–19:00)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C2592A]" />
                <span>+7 (800) 555-01-48</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C2592A]" />
                <span>hello@kora-roastery.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E3D8C8] pt-6 text-xs text-[#66584E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KORA ROASTERY. Все названия и контакты вымышлены.</p>
          <span className="inline-flex items-center rounded-full border border-[#D8CBB8] bg-[#FAF6F0] px-3 py-1 font-mono text-[11px] text-[#57493F]">
            Демо-проект · Портфолио
          </span>
        </div>
      </div>
    </footer>
  );
}
