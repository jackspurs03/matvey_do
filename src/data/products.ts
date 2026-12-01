export type ProductStatus = 'in' | 'preorder' | 'soon' | 'sold';

export type Product = {
  id: string;
  name: string;
  type: string;
  material: string;
  volume: string;
  price: number | null;
  status: ProductStatus;
  statusLabel: string;
  aromas: string[];
  photo: string;
  burn?: string;
  note?: string;
  color?: boolean;
  colors?: string[];
  colorName?: string;
  aromasLabel?: string;
};

/**
 * Линейка — по постам канала «МАТВЕЙ ДЕЛАЕТ» за 2025–2026:
 * бетон, панельки, заборы, флюид, диффузоры и кашпо.
 * Цены — с каталожных карточек; наличие меняется партиями.
 */
export const products: Product[] = [
  {
    id: 'beton',
    name: 'Бетон',
    type: 'свеча',
    material: 'бетон, кокосовый воск, двойной фитиль',
    volume: '165 мл',
    price: 1450,
    status: 'in',
    statusLabel: 'В наличии',
    aromas: ['cedar-saffron', 'honey-milk', 'bonfire-night', 'leather-wood', 'tobacco-vanilla'],
    photo: '000125_2.jpg',
    burn: 'около 20 часов',
    note: 'Классика: цилиндр с рваным краем. Льётся с лета 2025-го.',
  },
  {
    id: 'panelka',
    name: 'Панелька',
    type: 'свеча',
    material: 'гипс, кокосовый воск, двойной фитиль',
    volume: '115 мл',
    price: 1500,
    status: 'preorder',
    statusLabel: 'Предзаказ',
    aromas: ['cedar-saffron', 'leather-wood', 'bonfire-night', 'honey-cones', 'mandarin-cinnamon'],
    photo: '000135_2.jpg',
    note: 'Самая народная. Партии по 10–15 шт., часто уходят до отливки.',
  },
  {
    id: 'zabor',
    name: 'Забор',
    type: 'свеча',
    material: 'бетон, кокосовый воск, двойной фитиль',
    volume: '110 мл',
    price: 1400,
    status: 'in',
    statusLabel: 'В наличии',
    aromas: ['cedar-saffron', 'leather-wood', 'honey-milk', 'spiced-cherry', 'frost-spruce'],
    photo: '000140_2.jpg',
    note: 'Легендарный ПО-2. Тот самый забор из детства.',
  },
  {
    id: 'diffuser',
    name: 'Диффузор',
    type: 'диффузор',
    material: 'бетон, палочки',
    volume: '50 мл',
    price: 1100,
    status: 'in',
    statusLabel: 'В наличии',
    aromas: ['black-vanilla', 'fresh-linen', 'teak'],
    photo: 'diffuser-2026.jpg',
    note: 'Без огня. Тот же бетон, другой характер.',
  },
  {
    id: 'fluid',
    name: 'Флюид «Огненная лошадь»',
    type: 'подсвечник',
    material: 'бетон, ручная заливка цвета',
    volume: 'под свечу',
    price: null,
    status: 'preorder',
    statusLabel: 'Под заказ',
    aromas: [],
    aromasLabel: 'под свечу из бетона',
    photo: 'fluid-red.jpg',
    note: 'Красный + оранжевый, каждый рисунок уникален. Не свеча — подсвечник под бетонную свечу.',
    color: true,
    colors: ['#c30409', '#ff6d0b', '#f7c34b'],
    colorName: 'Огненная лошадь',
  },
  {
    id: 'kashpo',
    name: 'Кашпо «Стиль»',
    type: 'кашпо',
    material: 'бетон, акриловый лак',
    volume: '1,5 л',
    price: 2000,
    status: 'in',
    statusLabel: 'В наличии',
    aromas: [],
    photo: 'kashpo-style.jpg',
    note: 'Ø15 см, высота 12 см. Не свеча, но тоже бетон и тоже вручную.',
  },
];

export type DropItem = { photo: string; color: string; name: string };

export const drop = {
  id: 'nevalyashki',
  title: 'Неваляшки',
  label: 'DROP 02 · ОСЕНЬ 2026',
  status: 'Серия закрыта',
  text: 'Бетонные неваляшки, расписаны вручную — разобрали за день. В ноябре добавились кошечка и суккубка. Бетонная версия — следующий дроп.',
  items: [
    { photo: 'doll-01.jpg', color: '#2E6F6D', name: 'Бирюзовая' },
    { photo: 'doll-02.jpg', color: '#C6EE4B', name: 'Кислотная' },
    { photo: 'doll-03.jpg', color: '#C0165C', name: 'Пурпурная' },
    { photo: 'doll-04.jpg', color: '#161616', name: 'Чёрная' },
    { photo: 'doll-cat.jpg', color: '#7B5EA7', name: 'Кошечка' },
    { photo: 'doll-succubus.jpg', color: '#E0632B', name: 'Суккубка' },
  ] as DropItem[],
};

export type Shot = { src: string; alt: string };

export const productionShots: Shot[] = [
  { src: 'workshop-cast.jpg', alt: 'Стол с сотней свежих бетонных отливок в мастерской' },
  { src: 'burning.jpg', alt: 'Горящая бетонная свеча с четырьмя фитилями в мастерской' },
  { src: 'workshop-pack.jpg', alt: 'Чёрные коробки «Матвей делает» с мазками, готовые к отправке' },
];

export const storyPhoto = {
  src: 'master.jpg',
  alt: 'Матвей у панельного дома в Краснодаре',
};

