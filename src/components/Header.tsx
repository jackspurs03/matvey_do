import { useEffect, useState } from 'react';
import { IconClose, IconMenu, IconSend } from './Icons';

const links = [
  ['#catalog', 'Каталог'],
  ['#drops', 'Дропы'],
  ['#aromas', 'Ароматы'],
  ['#craft', 'Цех'],
  ['#order', 'Заказ'],
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.classList.add('is-locked');
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="header">
      <div className="shell">
        <div className="header__row">
          <a className="logo" href="#" onClick={() => setOpen(false)} aria-label="Матвей делает — на главную">
            <span>МАТВЕЙ</span>
            <span>ДЕЛАЕТ</span>
            <small>свечи из бетона · краснодар</small>
          </a>
          <nav id="main-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Основная навигация">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav__order" href="#order" onClick={() => setOpen(false)}>
              <IconSend size={15} />
              Заказать в Telegram
            </a>
          </nav>
          <a className="btn header__order" href="#order" onClick={() => setOpen(false)} aria-label="Заказать">
            <IconSend size={15} />
            <span>Заказать</span>
          </a>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          >
            {open ? <IconClose size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
