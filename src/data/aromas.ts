export type AromaColors = [string, string, string];

export type Aroma = {
  id: string;
  name: string;
  colors: AromaColors;
  notes: { top: string; mid: string; base: string } | null;
  inProducts: string[];
  bg: string;
  tag?: string;
};

/**
 * Цвета блоков сняты с обновлённых пирамид ароматов в Telegram-канале:
 * [верхние ноты, средние ноты, базовые ноты].
 * Зимние ароматы остались в архиве — доступны, пока есть запасы.
 */
export const aromas: Aroma[] = [
  {
    id: 'black-vanilla',
    bg: '000125_2.jpg',
    name: 'Black Vanilla',
    colors: ['#cfb18c', '#eeae44', '#1e1916'],
    notes: {
      top: 'яблоко, апельсин, клубника, лайм',
      mid: 'парное молоко, анис, жасмин',
      base: 'бобы тонка, чёрная ваниль, мускус, кокос, карамель',
    },
    inProducts: ['diffuser', 'beton'],
  },
  {
    id: 'cedar-saffron',
    bg: '000135_2.jpg',
    name: 'Кедр / шафран',
    colors: ['#747567', '#996f56', '#141a0e'],
    notes: {
      top: 'цедра апельсина, эвкалипт, бергамот',
      mid: 'шафран, малина, корица',
      base: 'кедр, пачули, мускус, сандал, дубовый мох',
    },
    inProducts: ['beton', 'panelka', 'zabor'],
  },
  {
    id: 'leather-wood',
    bg: '000117_2.jpg',
    name: 'Кожа / древесина',
    colors: ['#a9ab9e', '#7c7d78', '#2c2d28'],
    notes: {
      top: 'мандарин, бергамот, имбирь',
      mid: 'кашмеран, гвоздика, сирень, корица, нероли',
      base: 'древесный уголь, пачули, кедр, кремниевый аккорд, ваниль, мускус',
    },
    inProducts: ['beton', 'panelka', 'zabor'],
  },
  {
    id: 'bonfire-night',
    bg: '000140_2.jpg',
    name: 'Ночь костров',
    colors: ['#9c4800', '#351307', '#161f30'],
    notes: {
      top: 'голубой розмарин, кожура апельсина',
      mid: 'гвоздика, корица, дикая малина',
      base: 'пачули, кедр, сандал, кашемир, мускус',
    },
    inProducts: ['beton', 'panelka'],
  },
  {
    id: 'tobacco-vanilla',
    bg: '000125_2.jpg',
    name: 'Табак / ваниль',
    colors: ['#dda17f', '#996f56', '#ad8a6c'],
    notes: {
      top: 'апельсин, бергамот, эвкалипт',
      mid: 'банановый лист, бобы тонка, сирень, корица',
      base: 'табак, ваниль, кедр, пачули',
    },
    inProducts: ['beton', 'diffuser'],
  },
  {
    id: 'honey-milk',
    bg: '000140_5.jpg',
    name: 'Медовое молоко',
    colors: ['#f0d9a8', '#d9a441', '#6b4a22'],
    notes: {
      top: 'коричневый сахар, ваниль',
      mid: 'кокосовое молоко, бадьян, мёд',
      base: 'карамель, пачули, цветок миндаля',
    },
    inProducts: ['beton', 'zabor'],
  },
  {
    id: 'honey-cones',
    bg: '000135_2.jpg',
    name: 'Мёд с еловыми шишками',
    colors: ['#d79a7b', '#272c15', '#1e1916'],
    notes: {
      top: 'чёрное яблоко, эвкалипт, апельсин',
      mid: 'золотарник, цветки апельсина, сосна',
      base: 'сосновые шишки, чёрная ваниль, кашемировый мускус',
    },
    inProducts: ['panelka', 'zabor'],
  },
  {
    id: 'teak',
    bg: '000093_2.jpg',
    name: 'Тиковое дерево',
    colors: ['#898383', '#b4a797', '#1e1916'],
    notes: {
      top: 'лимон, апельсин, цедра лайма',
      mid: 'розмарин, жасмин, роза',
      base: 'коряга, морской мох, амбра, мускус',
    },
    inProducts: ['diffuser', 'zabor'],
  },
  {
    id: 'dusk-amber',
    bg: '000140_3.jpg',
    name: 'Сумеречный лес и янтарь',
    colors: ['#5e6b4f', '#b8893f', '#24261c'],
    notes: {
      top: 'эвкалипт, бергамот, мандарин',
      mid: 'чёрный кардамон, герань, кашемир',
      base: 'дубовый мох, белый кедр, амбра',
    },
    inProducts: ['beton', 'zabor'],
  },
  {
    id: 'spiced-cherry',
    bg: '000140_4.jpg',
    name: 'Пряная вишня',
    colors: ['#7a1a20', '#b34a2b', '#e0b98f'],
    notes: {
      top: 'сочная вишня, апельсин',
      mid: 'корица, гвоздика, имбирь',
      base: 'древесная дымка, ваниль, мускус',
    },
    inProducts: ['zabor'],
  },
  {
    id: 'black-coconut',
    bg: '000117_3.jpg',
    name: 'Чёрный кокос',
    colors: ['#21201c', '#bdae97', '#ada592'],
    notes: {
      top: 'чёрный кокос, чайные листья',
      mid: 'кокосовое молоко, цветок камелии',
      base: 'белый мускус, ваниль',
    },
    inProducts: ['diffuser'],
  },
  {
    id: 'fresh-linen',
    bg: '000093_1.jpg',
    name: 'Свежий лён',
    colors: ['#cdc4bd', '#b09f8f', '#776758'],
    notes: {
      top: 'душистый горошек, бергамот, жимолость',
      mid: 'эстрагон, озон, кашемир',
      base: 'стручки ванили, амбра',
    },
    inProducts: ['diffuser'],
  },
  {
    id: 'frost-spruce',
    bg: '000140_2.jpg',
    name: 'Морозная ель',
    colors: ['#78939e', '#373751', '#43493d'],
    notes: {
      top: 'бергамот, кокос, цветок апельсина',
      mid: 'гелиотроп, жареный зефир, коричневый сахар',
      base: 'белая сосна, кедр, ваниль, амбра, сандал',
    },
    inProducts: ['zabor', 'panelka'],
    tag: 'зимняя серия',
  },
  {
    id: 'mulled-wine',
    bg: '000140_4.jpg',
    name: 'Глинтвейн',
    colors: ['#d06902', '#421512', '#8a0012'],
    notes: {
      top: 'апельсин, анис, красная вишня',
      mid: 'корица, тёртый мускатный орех, свежий имбирь',
      base: 'гвоздика, сладкая ваниль, сахар',
    },
    inProducts: ['panelka', 'zabor'],
    tag: 'зимняя серия',
  },
  {
    id: 'mandarin-cinnamon',
    bg: '000140_5.jpg',
    name: 'Мандарин / корица',
    colors: ['#f98609', '#122310', '#8b4523'],
    notes: {
      top: 'мандарин, ваниль',
      mid: 'фиалка, хвоя, цедра апельсина',
      base: 'корица, сандал, мускус',
    },
    inProducts: ['panelka', 'zabor'],
    tag: 'зимняя серия',
  },
];

export const aromaById = Object.fromEntries(aromas.map((a) => [a.id, a]));
