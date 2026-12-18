import { local } from './local';
import { site } from './site';

export const pagesMeta = {
  '/': {
    title: `Catering en ${local.city} y alrededores | ${site.name}`,
    description:
      'Catering en Ciudad Real y a una hora: Puertollano, Almagro, Daimiel, Manzanares y Valdepeñas. Bodas, comuniones y eventos a tu medida.',
  },
  '/servicios': {
    title: `Servicios de catering para eventos | ${site.name}`,
    description:
      'Cócteles, menús y buffets en Ciudad Real y alrededores, hasta una hora. Bodas, comuniones, empresas y celebraciones privadas.',
  },
  '/bodas': {
    title: `Catering de bodas y banquetes en ${local.city} | ${site.name}`,
    description:
      'Catering y banquetes de boda en Ciudad Real y fincas a una hora: cóctel, banquete o mixto, de 30 a 500 invitados. Menús de boda desde 80 €/invitado.',
  },
  '/comuniones': {
    title: `Catering y menú de comunión en ${local.city} | ${site.name}`,
    description:
      'Menús de comunión para adultos y niños, mesa dulce y servicio en casa, jardín o salón en Ciudad Real y alrededores. Presupuesto a medida, desde 30 €/persona.',
  },
  '/eventos': {
    title: `Catering para eventos en ${local.city} | ${site.name}`,
    description:
      'Catering para eventos de empresa y celebraciones privadas en Ciudad Real y a una hora. Cócteles, menús y servicio adaptados a tu presupuesto.',
  },
  '/catering-empresas': {
    title: `Catering para empresas en ${local.city} | ${site.name}`,
    description:
      'Catering de empresa en Ciudad Real y a una hora: cenas de Navidad, cócteles, inauguraciones y coffee breaks. Propuesta por escrito y factura a empresa.',
  },
  '/celebraciones': {
    title: `Catering para cumpleaños y fiestas en ${local.city} | ${site.name}`,
    description:
      'Catering para cumpleaños, aniversarios, bautizos y fiestas en casa o en finca en Ciudad Real y a una hora. Menú, camareros y montaje a tu medida.',
  },
  '/bautizos': {
    title: `Catering para bautizos en Ciudad Real | ${site.name}`,
    description:
      'Catering de bautizo en Ciudad Real y a una hora: aperitivo tras la iglesia, cóctel o comida en mesa, en casa, jardín, finca o salón. Desde 25 €/persona.',
  },
  '/coffee-break-empresas': {
    title: `Coffee break para empresas en Ciudad Real | ${site.name}`,
    description:
      'Coffee break y desayunos de empresa en Ciudad Real y a una hora: jornadas, formaciones y reuniones. Montaje, servicio, recogida y factura a empresa.',
  },
  '/crea-tu-evento': {
    title: `Eventos personalizados y temáticos | ${site.name}`,
    description:
      'Eventos a medida en Ciudad Real y alrededores: temática, decoración, comida y corners. Catering creativo hasta una hora de la ciudad.',
  },
  '/luxury-experiences': {
    title: `Viajes de lujo en España | ${site.name}`,
    description:
      'Viajes de lujo a medida por España para invitados internacionales. Llegadas privadas, fincas, vino y costa con Azurea Luxury Experiences.',
  },
  '/sobre-azurea': {
    title: `Sobre ${site.name} | Catering en ${local.city}`,
    description:
      'Azurea Catering, en Ciudad Real. Celebraciones en la ciudad, la provincia y localidades a alrededor de una hora.',
  },
  '/blog': {
    title: `Blog de catering y eventos en ${local.city} | ${site.name}`,
    description:
      'Ideas, precios orientativos y consejos para organizar bodas, comuniones, cenas de empresa y celebraciones en Ciudad Real y alrededores.',
  },
  '/contacto': {
    title: `Contacto y presupuesto | ${site.name}`,
    description:
      'Presupuesto de catering en Ciudad Real y alrededores, hasta una hora. Teléfono, WhatsApp y formulario para bodas, comuniones y eventos.',
  },
  '/aviso-legal': {
    title: `Aviso legal | ${site.name}`,
    description: 'Información legal del sitio web de Azurea Catering.',
  },
  '/politica-de-privacidad': {
    title: `Política de privacidad | ${site.name}`,
    description: 'Información sobre el tratamiento de datos personales en Azurea Catering.',
  },
  '/politica-de-cookies': {
    title: `Política de cookies | ${site.name}`,
    description: 'Información sobre el uso de cookies en el sitio web de Azurea Catering.',
  },
} as const;

export type PagePath = keyof typeof pagesMeta;

export const breadcrumbLabels: Record<PagePath, string> = {
  '/': 'Inicio',
  '/servicios': 'Servicios',
  '/bodas': 'Catering para bodas',
  '/comuniones': 'Catering para comuniones',
  '/eventos': 'Eventos',
  '/catering-empresas': 'Catering para empresas',
  '/celebraciones': 'Catering para celebraciones',
  '/bautizos': 'Catering para bautizos',
  '/coffee-break-empresas': 'Coffee break para empresas',
  '/crea-tu-evento': 'Crea tu evento',
  '/luxury-experiences': 'Luxury Experiences',
  '/sobre-azurea': 'Sobre Azurea',
  '/blog': 'Blog',
  '/contacto': 'Contacto',
  '/aviso-legal': 'Aviso legal',
  '/politica-de-privacidad': 'Política de privacidad',
  '/politica-de-cookies': 'Política de cookies',
};

export function getPageMeta(path: PagePath) {
  return pagesMeta[path];
}
