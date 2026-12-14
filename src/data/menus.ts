/**
 * Platos y propuestas reales de los dossieres de Azurea (temporada 2027). Son ejemplos:
 * cada menú se diseña a medida. Sin precios (regla del titular: todo es personalizado).
 */
export interface MenuExample {
  label: string;
  title: string;
  items: string[];
  note?: string;
}

export const communionMenus: MenuExample[] = [
  {
    label: 'Adultos',
    title: 'Entrantes para compartir',
    items: [
      'Salmorejo al estilo andaluz o salmorejo de sandía',
      'Tabla de jamón ibérico y quesos D.O. La Mancha',
      'Risotto de boletus y perdiz',
      'Croquetas de jamón ibérico y de secreto con miel',
      'Dados de sepia rebozada con mahonesa de cítricos',
      'Bombones de salmón, aguacate y queso crema',
      'Mini brioche de pulled pork',
      'Sorbete de cítricos',
    ],
  },
  {
    label: 'Adultos',
    title: 'Segundos a elegir y postre',
    items: [
      'Solomillo en salsa al Pedro Ximénez',
      'Cachopo de ciervo con queso D.O. La Mancha',
      'Carrillera en salsa al Pedro Ximénez',
      'Merluza en salsa de puerros y cava o lubina a la meunière',
      'Tarta de chocolate crujiente con helado',
    ],
    note: 'Con vinos de la tierra, cerveza, agua y café.',
  },
  {
    label: 'Niños',
    title: 'Menú infantil',
    items: ['Plato combinado de pollo empanado con patatas', 'Tarta de chocolate crujiente', 'Bebida y pan'],
    note: 'Con mesa propia para que coman antes y vuelvan a jugar.',
  },
];

export const weddingDishes: MenuExample[] = [
  {
    label: 'Cóctel',
    title: 'Bocados de bienvenida',
    items: [
      'Taco de rabo de toro',
      'Tartar de salmón con berenjenas de Almagro',
      'Lagrimitas de presa ibérica',
      'Cazuelita de arroz',
    ],
  },
  {
    label: 'En mesa',
    title: 'Primero, segundo y postre',
    items: ['Timbal de gambas con aguacate y queso crema', 'Milhojas de magret de pato', 'Cremoso de turrón con Lotus'],
    note: 'Maridado con vinos de la tierra.',
  },
];

export const corners: { title: string; text: string }[] = [
  { title: 'Jamón con cortador', text: 'Jamón seleccionado y cortado al momento por un maestro cortador.' },
  { title: 'Quesos D.O. La Mancha', text: 'Quesos manchegos de distintas curaciones, con sus acompañamientos.' },
  { title: 'Vermut y gildas', text: 'El ritual del aperitivo: vermut, gildas y encurtidos.' },
  { title: 'Brasas en directo', text: 'Chorizo, morcilla, panceta y secreto ibérico sobre carbón natural.' },
  { title: 'Paellas y arroces', text: 'Arroces al momento: de pollo, de marisco, del señoret, negro o con bogavante.' },
  { title: 'Candy bar y mesa dulce', text: 'Golosinas, pastelitos y palmeras de chocolate, con la estética del evento.' },
];

export const cocktailMenus: MenuExample[] = [
  {
    label: 'Cóctel clásico',
    title: 'Para picar de pie',
    items: [
      'Tablas de jamón y quesos D.O. La Mancha',
      'Mini vasitos de ensaladilla rusa',
      'Pinchos de tortilla de patatas',
      'Croquetas de jamón ibérico y de secreto',
      'Empanadas brioche de carnes nacionales',
      'Mini hamburguesas con salsa de miel y mostaza',
    ],
  },
  {
    label: 'Cóctel premium',
    title: 'Para sorprender',
    items: [
      'Cucharita de pulpo aliñado',
      'Langostinos crunchy con mahonesa de lima',
      'Piruletas de ciervo con tocino ibérico',
      'Macarons de paté cinegético',
      'Mini cachopos de ternera con queso D.O. La Mancha',
      'Cazuelita de arroz de marisco',
    ],
  },
];

export const businessMenus: MenuExample[] = [
  {
    label: 'Coffee break',
    title: 'Coffee break clásico',
    items: [
      'Mini sándwiches de jamón y queso',
      'Mini pinchos de tortilla de patatas',
      'Croissants de mantequilla, palmeritas de chocolate y mini muffins',
      'Cafés, tés e infusiones',
      'Aguas infusionadas (cítrica y pepino), zumos y bebidas naturales',
    ],
  },
  {
    label: 'Cóctel de empresa',
    title: 'Cóctel clásico',
    items: [
      'Salmorejo cordobés con virutas de jamón',
      'Mini timbal de ensaladilla de pulpo',
      'Risotto de boletus con escabeche de perdiz',
      'Lagrimitas de presa ibérica con mojo picón',
      'Croquetas caseras de jamón ibérico y de secreto con miel',
    ],
    note: 'Con vinos de la tierra, cerveza, refrescos y agua.',
  },
  {
    label: 'Cóctel de empresa',
    title: 'Cóctel premium',
    items: [
      'Vasito de salmorejo de sandía',
      'Tabla de jamón ibérico y quesos D.O. La Mancha',
      'Tosta de tartar de atún con mahonesa de trufa',
      'Langostinos crunchy con salsa de mango',
      'Mini cazuelita de carrilleras al Pedro Ximénez',
      'Mini cachopitos de ciervo con queso D.O. La Mancha',
    ],
  },
];
