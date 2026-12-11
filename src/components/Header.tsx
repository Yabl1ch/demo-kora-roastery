import { useState } from 'react';
import { ArrowRightGlyph, KoraMark, MenuGlyph } from './Icons';

interface HeaderProps {
  onNavigate: (target: string) => void;
}

const NAV_ITEMS = [
  { label: 'Каталог лотов', href: '#catalog' },
  { label: 'Подписка −15%', href: '#subscription' },
  { label: 'Об обжарне', href: '#story' },
  { label: 'Дегустация', href: '#order' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="kora-header">
      <div className="kora-container kora-header__inner">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#top');
          }}
          className="kora-brand"
          aria-label="KORA ROASTERY — на главную"
        >
          <span className="kora-brand__mark">
            <KoraMark />
          </span>
          <span className="kora-brand__text">
            <span className="kora-brand__name">KORA</span>
            <span className="kora-brand__sub">Roastery</span>
          </span>
        </a>

        <nav className="kora-nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="kora-nav__link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="kora-header__actions">
          <button
            type="button"
            onClick={() => handleNavClick('#catalog')}
            className="kora-btn kora-btn--ink kora-btn--sm"
          >
            <span>Подобрать зерно</span>
            <ArrowRightGlyph />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="kora-menu-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          <MenuGlyph open={mobileOpen} />
        </button>
      </div>

      <div className={`kora-mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <div className="kora-mobile-drawer__inner">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="kora-mobile-drawer__link"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('#catalog')}
            className="kora-btn kora-btn--primary kora-btn--full kora-mobile-drawer__cta"
          >
            <span>Подобрать зерно</span>
            <ArrowRightGlyph />
          </button>
        </div>
      </div>
    </header>
  );
}
