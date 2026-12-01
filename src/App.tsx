import { useEffect } from 'react';
import { BrushDefs } from './components/Brush';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee, Ticker } from './components/Ribbons';
import { Catalog } from './components/Catalog';
import { Drops } from './components/Drops';
import { Aromas } from './components/Aromas';
import { Craft } from './components/Craft';
import { Footer, Order } from './components/Order';
import './styles/global.css';

export default function App() {
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  return (
    <>
      <BrushDefs />
      <Ticker />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Catalog />
        <Drops />
        <Aromas />
        <Craft />
        <Order />
      </main>
      <Footer />
    </>
  );
}
