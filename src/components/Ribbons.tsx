const items = [
  'Ручная отливка',
  'Краснодар',
  'Бетон',
  'Кокосовый воск',
  'Двойной фитиль',
  'Бесплатная доставка',
  'Сделано в России',
];

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1, 2, 3].map((k) => (
          <div className="ticker__group" key={k}>
            {items.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  const words = ['Бетон. Воск. Огонь.', 'Не сувенир', 'Лью вручную', 'Сделано в Краснодаре'];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {words.map((w) => (
              <b key={w}>{w}</b>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
