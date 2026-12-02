import { useState } from 'react';
import { aromas, type Aroma } from '../data/aromas';
import { readable } from './Brush';
import { IconPlus } from './Icons';
import { asset } from '../lib/asset';

const NOTE_LABELS = ['Верхние ноты', 'Средние ноты', 'Базовые ноты'] as const;

function plural(n: number, forms: [string, string, string]) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
  return forms[2];
}

function Panel({ a }: { a: Aroma }) {
  return (
    <div className="aroma__panel">
      <div className="aroma__bg">
        <img src={asset(`photos/${a.bg}`)} alt="" aria-hidden="true" loading="lazy" />
      </div>
      <div className="aroma__notes">
        {a.notes ? (
          NOTE_LABELS.map((label, i) => (
            <div
              key={label}
              className="note"
              style={{ background: a.colors[i], color: readable(a.colors[i]) }}
            >
              <span className="note__label">{label}</span>
              <span className="note__text">{[a.notes!.top, a.notes!.mid, a.notes!.base][i]}</span>
            </div>
          ))
        ) : (
          <div className="aroma__empty">
            <span className="mono">Пирамида не опубликована</span>
            <p>Аромат есть в наличии — состав и звучание уточняйте в Telegram.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Aromas() {
  const [open, setOpen] = useState<string | null>(aromas[0].id);
  return (
    <section id="aromas" className="section">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="index">03 / АРОМАТЫ</span>
            <h2>Пирамиды</h2>
          </div>
          <p className="section__note">
            Цвет — это нота: верх, середина, база. Так же размечены карточки в Telegram. Зимняя серия — пока есть
            запасы.
          </p>
        </div>

        <div className="aromas">
          {aromas.map((a, i) => (
            <div
              key={a.id}
              className={`aroma ${open === a.id ? 'is-open' : ''}`}
              style={{ ['--c1' as string]: a.colors[0], ['--c2' as string]: a.colors[1], ['--c3' as string]: a.colors[2] }}
            >
              <button
                className="aroma__row"
                onClick={() => setOpen(open === a.id ? null : a.id)}
                aria-expanded={open === a.id}
              >
                <span className="aroma__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="aroma__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="aroma__name">
                  {a.name}
                  {a.tag && <em className="aroma__tag">{a.tag}</em>}
                </span>
                <span className="aroma__in mono muted">
                  {a.inProducts.length
                    ? `${a.inProducts.length} ${plural(a.inProducts.length, ['товар', 'товара', 'товаров'])}`
                    : 'по запросу'}
                </span>
                <span className="aroma__plus" aria-hidden="true">
                  <IconPlus size={18} />
                </span>
              </button>
              {open === a.id && <Panel a={a} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
