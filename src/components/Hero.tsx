import { IconTruck } from './Icons';
import { orderLink } from '../data/links';
import { asset } from '../lib/asset';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={asset('video/hero-poster.jpg')}
        >
          <source src={asset('video/hero.mp4')} type="video/mp4" />
        </video>
      </div>

      <div className="shell hero__grid">
        <div className="hero__text">
          <h1 className="hero__h1">
            Свечи
            <br />
            из <em>бетона</em>.
            <br />
            Пахнут
            <br />
            как надо.
          </h1>
          <p className="hero__sub">
            Меня зовут Мотя. Лью вручную в Краснодаре: панельки, заборы, бетон и флюиды. Кокосовый воск, двойной
            фитиль, запах, который остаётся после огня.
          </p>
          <div className="hero__actions">
            <a className="btn btn--hero" href="#catalog">
              Смотреть каталог
            </a>
            <a className="hero__order mono" href={orderLink} target="_blank" rel="noreferrer">
              Заказать в Telegram →
            </a>
          </div>
          <div className="hero__meta">
            <span>6 моделей</span>
            <span>15 ароматов</span>
            <span>от 1100 ₽</span>
            <span className="hero__delivery">
              <IconTruck size={14} />
              бесплатно по РФ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
