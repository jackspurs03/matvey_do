import { IconInstagram, IconSend, IconYouTube } from './Icons';
import { channel, instagram, orderLink, telegram, youtube } from '../data/links';

const steps = [
  ['01', 'Выбрать модель и аромат'],
  ['02', 'Написать в Telegram'],
  ['03', 'Оплатить — предоплата'],
  ['04', 'Проверить в ПВЗ'],
];

export function Order() {
  return (
    <section id="order" className="section">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="index">05 / ЗАКАЗ</span>
            <h2>Четыре шага</h2>
          </div>
          <p className="section__note">
            Свечи уходят партиями. Если позиции нет — собираю предзаказ и отливаю под него.
          </p>
        </div>
        <div className="steps">
          {steps.map(([n, t]) => (
            <div className="step" key={n}>
              <b>{n}</b>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <div className="order__cta">
          <a className="btn btn--big" href={orderLink} target="_blank" rel="noreferrer">
            <IconSend size={16} />
            <span>Заказать в Telegram</span>
          </a>
          <p className="order__note">
            Доставка по России бесплатная, отправляю Ozon. Калининград, Сахалин и СНГ — отдельно. Панельки и
            заборы часто уходят в предзаказ — партия собирается за 2–3 дня. Корпоративные заказы от 10 шт — свой
            дизайн и упаковка.
          </p>
        </div>
        <div className="order__warning">
          <span className="mono">Важно</span>
          <p>
            Проверяйте посылку в ПВЗ. Если свеча разбилась — Ozon компенсирует только при проверке на месте,
            дома уже не докажешь.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__row">
        <a className="logo logo--sm" href="#">
          <span>МАТВЕЙ</span>
          <span>ДЕЛАЕТ</span>
          <small>краснодар · с 2025</small>
        </a>
        <div className="mono footer__links">
          <a href={telegram} target="_blank" rel="noreferrer">
            <IconSend size={15} />
            <span>Telegram — @matvey_delay</span>
          </a>
          <a href={channel} target="_blank" rel="noreferrer">
            <IconSend size={15} />
            <span>Каталог — @SDELANO_stuff</span>
          </a>
          <a href={youtube} target="_blank" rel="noreferrer">
            <IconYouTube size={15} />
            <span>YouTube — МАТВЕЙ ДЕЛАЕТ</span>
          </a>
          <a href={instagram} target="_blank" rel="noreferrer">
            <IconInstagram size={15} />
            <span>Instagram — @matvey_delaet</span>
          </a>
        </div>
        <div className="mono muted footer__legal">
          <span>© 2026 Матвей делает</span>
          <span>Сделано в России</span>
          <span>Цены не являются офертой</span>
        </div>
      </div>
    </footer>
  );
}
