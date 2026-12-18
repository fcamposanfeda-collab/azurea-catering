/**
 * Opiniones reales de clientes.
 * - bodas.net: titular de cada opinión, tal como aparece en la fuente.
 * - Google: texto visible de la reseña en el perfil de Google (captura facilitada por el titular el 18-12-2026).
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
export type ReviewTopic = 'boda' | 'comunion' | 'evento';

export interface Review {
  name: string;
  date: string;
  event?: string;
  source: ReviewSource;
  topic: ReviewTopic;
  text: string;
}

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
    name: 'Carmen G.',
    date: 'octubre 2026',
    source: 'Google',
    topic: 'evento',
    text: '¡Un catering de 10! Todo estaba buenísimo, con una presentación muy cuidada y una calidad excelente. El servicio fue impecable, el personal muy atento…',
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
    name: 'Lucía S.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: 'Una experiencia estupenda. Todo estaba delicioso, el servicio fue excelente y el trato inmejorable. Se nota el cariño y la profesionalidad en cada detalle. ¡Totalmente recomendable!',
  },
  {
    name: 'Mari',
    date: 'abril 2026',
    event: 'Boda',
    source: 'bodas.net',
    topic: 'boda',
    text: 'Hicieron de nuestro día, un momento único.',
  },
  {
    name: 'Alfonsa N.',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: 'Un servicio impecable. Buscaba calidad, profesionalidad y organización…',
  },
  {
    name: 'Pablo',
    date: 'noviembre 2026',
    source: 'Google',
    topic: 'evento',
    text: '¡Totalmente recomendable! Contratamos este catering para nuestro evento y fue todo un acierto.',
  },
  {
    name: 'Belén',
    date: 'octubre 2026',
    event: 'Boda',
    source: 'bodas.net',
    topic: 'boda',
    text: 'Nuestra especial boda.',
  },
  {
    name: 'Antonio',
    date: 'febrero 2026',
    event: 'Comunión',
    source: 'bodas.net',
    topic: 'comunion',
    text: 'Comunión de 10.',
  },
];

/** Opiniones a mostrar: primero las del tema de la página y después el resto, hasta `limit`. */
export function reviewsFor(topic?: ReviewTopic, limit = 6): Review[] {
  if (!topic) return reviews.slice(0, limit);
  const first = reviews.filter((review) => review.topic === topic);
  const rest = reviews.filter((review) => review.topic !== topic);
  return [...first, ...rest].slice(0, limit);
}
