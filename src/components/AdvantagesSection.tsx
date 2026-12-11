import { ROASTERY_NOTES } from '../data/coffee';
import { useReveal } from '../hooks/useReveal';

export function AdvantagesSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.05);

  return (
    <section id="story" ref={ref} className="kora-story">
      <div className="kora-container">
        <div className={`reveal kora-story__spread ${isVisible ? 'is-visible' : ''}`}>
          <figure className="kora-story__figure">
            <div className="kora-story__img-wrap">
              <img
                src="./images/roaster-beans.jpg"
                alt="Свежеобжаренные кофейные зёрна в стальном охладителе ростера с деревянным совком"
                className="kora-story__img"
              />
            </div>
            <figcaption className="kora-story__caption">
              <span>Охладитель ростера Giesen W15A сразу после выгрузки партии № 048</span>
              <span className="kora-plate__caption-code">Лист 02</span>
            </figcaption>
          </figure>

          <div className="kora-story__essay">
            <p className="kora-eyebrow kora-eyebrow--accent">Как устроена обжарня</p>
            <h2 className="kora-section-title">
              Обжариваем так, чтобы не перебивать характер зерна
            </h2>
            <p className="kora-story__paragraph" style={{ marginTop: '18px' }}>
              Кофе — это ягода, и у каждого региона свой природный профиль. Мы не пытаемся
              выровнять всё под один тёмный стандарт: для мытой Эфиопии строим короткую, бережную
              кривую, а для бразильского эспрессо добавляем чуть больше развития, чтобы в чашке
              появился тёплый орех и карамель.
            </p>
            <p className="kora-story__paragraph">
              Каждую пятницу вся команда садится за слепой каппинг новых партий — в продажу идут
              только те лоты, которые мы сами пьём дома.
            </p>
          </div>
        </div>

        <div className="kora-story__notes">
          {ROASTERY_NOTES.map((note, idx) => (
            <article
              key={note.roman}
              className={`reveal kora-note-item ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 45}ms` }}
            >
              <div className="kora-note-item__head">
                <span className="kora-note-item__roman">{note.roman}.</span>
                <h3 className="kora-note-item__title">{note.title}</h3>
              </div>
              <h4 className="kora-note-item__sub">{note.subtitle}</h4>
              <p className="kora-note-item__text">{note.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
