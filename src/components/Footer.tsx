import { KoraMark } from './Icons';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="kora-footer">
      <div className="kora-container">
        <div className="kora-footer__grid">
          <div>
            <div className="kora-brand">
              <span className="kora-brand__mark">
                <KoraMark />
              </span>
              <span className="kora-brand__text">
                <span className="kora-brand__name">KORA</span>
                <span className="kora-brand__sub">Roastery</span>
              </span>
            </div>
            <p className="kora-footer__about">
              Локальная обжарня спешелти-кофе и подписка на свежеобжаренное зерно. Обжариваем по
              вторникам и пятницам небольшими партиями.
            </p>
          </div>

          <div>
            <p className="kora-footer__col-title">Навигация</p>
            <ul className="kora-footer__links">
              {[
                { label: 'Каталог лотов', href: '#catalog' },
                { label: 'Калькулятор подписки', href: '#subscription' },
                { label: 'Об обжарне', href: '#story' },
                { label: 'Дегустационный сет', href: '#order' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kora-footer__col-title">Обжарочный цех</p>
            <ul className="kora-footer__links">
              <li>Москва, территория Хлебозавода, цех № 3</li>
              <li>Самовывоз и каппинг: пн–сб, 10:00–19:00</li>
              <li>Telegram-канал: @kora_roast_demo</li>
              <li>Почта для заметок: roast@koracafe.ru</li>
            </ul>
          </div>
        </div>

        <div className="kora-footer__bottom">
          <p>© {new Date().getFullYear()} KORA ROASTERY. Вымышленный бренд для демонстрации.</p>
          <span className="kora-footer__badge">Демо-проект · Портфолио</span>
        </div>
      </div>
    </footer>
  );
}
