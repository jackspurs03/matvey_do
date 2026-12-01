export const telegram = 'https://t.me/matvey_delay';
export const channel = 'https://t.me/SDELANO_stuff';
export const instagram = 'https://instagram.com/matvey_delaet';
// @МАТВЕЙДЕЛАЕТ — кириллический handle, оставляем URL-encoded для стабильности
export const youtube =
  'https://www.youtube.com/@%D0%9C%D0%90%D0%A2%D0%92%D0%95%D0%99%D0%94%D0%95%D0%9B%D0%90%D0%95%D0%A2';

const hello = 'Здравствуйте, Мотя! Хочу заказать свечу. Модель и аромат: ';

export const orderLink = `${telegram}?text=${encodeURIComponent(hello)}`;

export function orderFor(product: string) {
  const text = `Здравствуйте, Мотя! Хочу заказать: ${product}. Подскажите наличие, ароматы и сроки.`;
  return `${telegram}?text=${encodeURIComponent(text)}`;
}
