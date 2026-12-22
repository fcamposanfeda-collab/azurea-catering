/**
 * Opiniones reales de clientes.
 * - bodas.net: titular de cada opinión, tal como aparece en la fuente.
 * - Google: texto de la reseña en el panel de reseñas de Google (consultado el 18-12-2026 con permiso del titular).
 *   Cuando Google corta la reseña se termina con «…». Nombre de pila e inicial del apellido para proteger a los clientes.
 *   El mes es aproximado a partir de «Hace X» en la fecha de la captura.
 * Sin aggregateRating en el schema: solo se muestran como texto.
 */
export const reviewsSource = {
  name: 'bodas.net',
  url: 'https://www.bodas.net/catering/azurea-catering-&-eventos--e283969/opiniones',
  rating: '5,0',
  count: 5,
};

/** Enlace para dejar una reseña en el perfil de Google (facilitado por el titular desde Google Business Profile). */
export const googleReviewUrl = 'https://share.google/S17M0XNJqaFKnoeoz';

export type ReviewSource = 'bodas.net' | 'Google';
export type ReviewTopic = 'boda' | 'comunion' | 'celebracion' | 'empresa' | 'evento';

export interface Review {
  name: string;
  date: string;
  event?: string;
  source: ReviewSource;
  topic: ReviewTopic;
  text: string;
}

/** Valoración en Google comprobada el 18-12-2026 (panel de reseñas de Google). Solo como texto, sin aggregateRating. */
export const googleRating = { rating: '5/5', count: 31 };

export const reviews: Review[] = [
  {
    name: 'Adriana',
    date: 'noviembre 2026',
    event: 'Boda',
    source: 'bodas.net',
    topic: 'boda',
    text: 'Gastronomía inolvidable y un servicio impecable en nuestra boda.',
  },
  {
    name: 'Belén',
    date: 'octubre 2026',
    event: 'Boda',
    source: 'bodas.net',
    topic: 'boda',
    text: 'Contratamos este catering para la boda y superaron expectativas: la comida buenísima, la presentación espectacular y el servicio de 10. Tanto nosotros como los invitados quedamos contentísimos. Sin duda lo recomendaría para cualquier celebración. ¡Muchas gracias!',
  },
  {
    name: 'Lucía S.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: 'Una experiencia estupenda. Todo estaba delicioso, el servicio fue excelente y el trato inmejorable. Se nota el cariño y la profesionalidad en cada detalle. ¡Totalmente recomendable!',
  },
  {
    name: 'Inés R.',
    date: 'octubre 2026',
    event: 'Comunión',
    source: 'Google',
    topic: 'comunion',
    text: 'Contamos con su servicio de catering para una comunión y no pudo salir mejor.',
  },
  {
    name: 'Paco G.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: 'Comida riquísima, servicio impecable y un trato inmejorable. Todos los invitados encantados. ¡Repetiremos seguro!',
  },
  {
    name: 'Noel C.',
    date: 'noviembre 2026',
    event: 'Evento familiar',
    source: 'Google',
    topic: 'celebracion',
    text: 'Azurea cumplió todas mis expectativas para celebrar un evento familiar muy especial. El trato del personal fue excepcional y la calidad de sus productos es inmejorable. Sin duda volvería a contar con ellos.',
  },
  {
    name: 'Ángel C.',
    date: 'octubre 2026',
    event: 'Empresa',
    source: 'Google',
    topic: 'empresa',
    text: 'Un servicio impecable para nuestros eventos de empresa.',
  },
  {
    name: 'Mari',
    date: 'abril 2026',
    event: 'Boda',
    source: 'bodas.net',
    topic: 'boda',
    text: 'Solo podemos dar las gracias por el increíble trabajo que hicieron en nuestra boda. Cuidaron cada detalle con un mimo espectacular, siempre cercanos, atentos y pendientes de todos los invitados en todo momento…',
  },
  {
    name: 'Clara V.',
    date: 'octubre 2026',
    event: 'Bautizo',
    source: 'Google',
    topic: 'celebracion',
    text: 'Realizan un trabajo excepcional. Confiamos en ellos para celebrar el bautizo de mi sobrino y todo fue de 10…',
  },
  {
    name: 'Mari C.',
    date: 'noviembre 2026',
    event: 'Cumpleaños',
    source: 'Google',
    topic: 'celebracion',
    text: 'Los contraté para mi cumpleaños y ha sido todo un descubrimiento! Comida buenísima y servicio de 10. Muy recomendable.',
  },
  {
    name: 'Mario',
    date: 'mayo 2026',
    event: 'Bodas de plata',
    source: 'bodas.net',
    topic: 'celebracion',
    text: 'Para nuestra celebración de bodas de plata queríamos algo especial, y este catering lo hizo posible. La comida fue exquisita, variada y perfectamente elaborada, y el servicio fue atento y muy profesional. Una experiencia excelente de principio a fin.',
  },
  {
    name: 'Antonio',
    date: 'febrero 2026',
    event: 'Comunión',
    source: 'bodas.net',
    topic: 'comunion',
    text: 'Comunión de 10.',
  },
  {
    name: 'Francisco G.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: '¡Simplemente espectacular! Superaron todas nuestras expectativas. No tengo palabras para agradecer el trabajo de este catering. Desde el primer momento nos sentimos en las mejores manos.',
  },
  {
    name: 'Marta L.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: 'Excelente servicio, profesionales y atentos de todo detalle. A parte, cercanos y súper amables. Súper recomendable.',
  },
];

/** Opiniones a mostrar: primero las del tema de la página y después el resto, hasta `limit`. */
export function reviewsFor(topic?: ReviewTopic, limit = 6): Review[] {
  if (!topic) return reviews.slice(0, limit);
  const first = reviews.filter((review) => review.topic === topic);
  const rest = reviews.filter((review) => review.topic !== topic);
  return [...first, ...rest].slice(0, limit);
}
