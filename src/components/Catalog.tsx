import { aromaById } from '../data/aromas';
import { orderFor, orderLink } from '../data/links';
import { products, type Product } from '../data/products';
import { Brush, BrushMark, variantFor } from './Brush';
import { asset } from '../lib/asset';

function ProductCard({ p }: { p: Product }) {
  const names = p.aromas.map((id) => aromaById[id]?.name ?? id);
  const shown =
    p.aromasLabel ??
    (names.length
      ? `${names.slice(0, 3).join(' · ')}${names.length > 3 ? ` +${names.length - 3}` : ''}`
      : 'без аромата');

  return (
    <article className={`card ${p.status === 'sold' ? 'is-sold' : ''} ${p.color ? 'card--color' : ''}`}>
      <div className="card__media">
        <Brush variant={variantFor(p.id)} className="card__wash" filter="a" weight={190} />
        <img className="card__photo" src={asset(`photos/${p.photo}`)} alt={`${p.name}, ${p.volume}`} loading="lazy" />
        <div className="card__swatch">
          <BrushMark variant={variantFor(p.id)} />
        </div>
        <span className={`tag tag--${p.status}`}>{p.statusLabel}</span>
      </div>
      <div className="card__body">
        <h3 className="card__name">{p.name}</h3>
        <p className="card__aromas">{shown}</p>
        <p className="card__note">{p.note}</p>
        {p.colors && (
          <span className="card__colors" aria-label={`Цвет: ${p.colorName}`}>
            {p.colors.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
            <em>{p.colorName}</em>
          </span>
        )}
        <div className="card__row">
          <span className="price">{p.price ? `${p.price} ₽` : 'по запросу'}</span>
          <span className="mono muted">{p.volume}</span>
        </div>
        <a className="card__order" href={orderFor(p.name)} target="_blank" rel="noreferrer">
          <span>Заказать</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

export function Catalog() {
  return (
    <section id="catalog" className="section">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="index">01 / КАТАЛОГ</span>
            <h2>Что есть в цеху</h2>
          </div>
          <p className="section__note">
            Партии маленькие: наличие меняется каждую неделю. Цены — на момент публикации, актуальные — в
            Telegram.
          </p>
        </div>
        <div className="catalog">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>

        <div className="catalog__trust">
          <div>
            <b>Бесплатная доставка</b>
            <span>по России, Ozon</span>
          </div>
          <div>
            <b>2–3 дня</b>
            <span>отливка под заказ</span>
          </div>
          <div>
            <b>от 10 шт</b>
            <span>корпоративные партии</span>
          </div>
          <div>
            <b>Наборы</b>
            <span>соберу под задачу</span>
          </div>
          <a className="catalog__cta mono" href={orderLink} target="_blank" rel="noreferrer">
            Собрать заказ →
          </a>
        </div>
      </div>
    </section>
  );
}
