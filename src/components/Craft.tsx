import { diary } from '../data/diary';
import { productionShots, storyPhoto } from '../data/products';
import { asset } from '../lib/asset';

const facts = [
  { b: '17 500 ₽', s: 'первая закупка воска и отдушек' },
  { b: '100–120', s: 'бетонных отливок в день' },
  { b: '5 дней', s: 'от отливки до отправки' },
];

const quality = diary.find((d) => d.date === '20.01.2026');

export function Craft() {
  return (
    <section id="craft" className="section dark craft">
      <div className="shell">
        <div className="craft__head">
          <div>
            <span className="index">04 / МАСТЕР И ЦЕХ</span>
            <h2>
              Сначала были
              <br />
              татуировки
            </h2>
          </div>
          <p className="section__note">
            Один человек, одна мастерская и маленькие партии. Всё, что ниже — чтобы вы понимали, за что платите.
          </p>
        </div>

        <div className="craft__grid">
          <figure className="craft__portrait">
            <img src={asset(`photos/${storyPhoto.src}`)} alt={storyPhoto.alt} loading="lazy" />
          </figure>

          <div className="craft__text">
            <p className="craft__lead">
              Меня зовут Матвей, для своих — Мотя. Рисую с 2008 года, делал татуировки, расписывал стены и людей.
              В 2025-м купил воск и отдушки на 17 500 ₽ — с этого и начался цех.
            </p>
            <p>
              Свечи — не сувенир. Это тяжёлый бетон, который приятно держать в руке, кокосовый воск и запах,
              который остаётся в комнате после огня. Панельки, заборы, флюиды и неваляшки — всё отлито и расписано
              вручную в Краснодаре. Не для полки — для вас.
            </p>
            <blockquote className="craft__pull">
              «Я не перфекционист. Просто руки не из жопы.»
              <cite>Мотя, из канала</cite>
            </blockquote>

            <div className="craft__facts">
              {facts.map((f) => (
                <div className="craft__fact" key={f.b}>
                  <b>{f.b}</b>
                  <span>{f.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="craft__bottom">
          <div className="craft__shots">
            {productionShots.map((s) => (
              <img key={s.src} src={asset(`photos/${s.src}`)} alt={s.alt} loading="lazy" />
            ))}
          </div>
          <figure className="craft__quote">
            <blockquote>«{quality?.text ?? 'Только время показывает качество.'}»</blockquote>
            <figcaption>20.01.2026 · из канала</figcaption>
          </figure>
        </div>

        <a className="btn craft__cta" href="#catalog">
          Выбрать свечу →
        </a>
      </div>
    </section>
  );
}
