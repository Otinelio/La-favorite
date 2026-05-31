export const WA_PHONE = '22870759999';
export const PHONE_DISPLAY = '+228 70 75 99 99';
export const EMAIL = 'lafavorite.resto@gmail.com';
export const ADDRESS = 'Agoe Cacaveli, Route Bodjona, 200m après le carrefour Bodjona (non loin de la Cour d\'Appel), Lomé, Togo';

export function waLink(text: string) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
}
