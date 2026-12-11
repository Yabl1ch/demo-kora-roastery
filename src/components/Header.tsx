import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (target: string) => void;
}

const NAV_ITEMS = [
  { label: 'Каталог лотов', href: '#catalog' },
  { label: 'Подписка −15%', href: '#subscription' },
  { label: 'Об обжарне', href: '#advantages' },
  { label: 'Дегустация', href: '#order' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E3D8C8]/85 bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#top');
          }}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2592A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0] rounded-sm"
          aria-label="KORA ROASTERY — на главную"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B1410]/15 bg-[#1B1410] text-[#FAF6F0] transition-transform duration-500 ease-editorial group-hover:scale-105">
            <svg
              width="20"
              height="20"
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
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[22px] font-semibold tracking-[0.06em] text-[#1B1410]">
              KORA
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66584E]">
              Roastery
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 text-sm font-medium text-[#3A2C23] transition-colors duration-300 ease-editorial hover:text-[#C2592A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C2592A] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('#catalog')}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1B1410] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-all duration-300 ease-editorial hover:bg-[#C2592A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2592A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
          >
            <span>Подобрать зерно</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E3D8C8] bg-[#FFFDF9] text-[#1B1410] transition-colors duration-200 hover:border-[#1B1410] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-[#E3D8C8] bg-[#FAF6F0] transition-all duration-400 ease-editorial md:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-transparent'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="rounded-xl px-3 py-3 text-base font-medium text-[#1B1410] transition-colors hover:bg-[#F2EAE0]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('#catalog')}
            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C2592A] px-5 py-3.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#A3461D]"
          >
            <span>Подобрать зерно</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
