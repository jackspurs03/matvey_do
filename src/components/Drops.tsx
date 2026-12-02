import { drop } from '../data/products';
import { channel } from '../data/links';
import { Brush } from './Brush';
import { asset } from '../lib/asset';

export function Drops() {
  return (
    <section id="drops" className="section drops">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="index">02 / ДРОПЫ</span>
            <h2>
              Не всё
              <br />
              чёрно-белое
            </h2>
          </div>
          <p className="section__note">
            Раз в сезон — вещи вне каталога: штучные, ручные, одна партия. Ушли за день. Повторов не будет.
          </p>
        </div>

        <div className="drop">
          <div className="drop__meta">
            <span className="mono">{drop.label}</span>
            <h3>{drop.title}</h3>
            <p>{drop.text}</p>
            <span className="tag tag--sold">{drop.status}</span>
            <span className="drop__hint mono muted">Один экземпляр · ручная роспись</span>
            <a className="drop__link mono" href={channel} target="_blank" rel="noreferrer">
              Следить за дропами →
            </a>
          </div>
          <div className="drop__grid">
            {drop.items.map((it) => (
              <figure className="drop__item" key={it.photo} style={{ ['--accent' as string]: it.color }}>
                <div className="drop__img">
                  <img src={asset(`photos/${it.photo}`)} alt={`Неваляшка — ${it.name}`} loading="lazy" />
                </div>
                <figcaption>
                  <span className="drop__chip" />
                  <span className="mono">{it.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="drop__strip">
          <Brush variant={2} filter="a" weight={120} />
          <span>Дропы не повторяются</span>
        </div>
      </div>
    </section>
  );
}
