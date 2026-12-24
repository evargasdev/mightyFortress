import { SITE } from "./site";

export const SITE_URL = SITE.url;
const domain = new URL(SITE_URL).host;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ORGANIZATION_LOGO = new URL(SITE.logo, SITE_URL).href;

export const OG_IMAGE = {
  url: new URL(SITE.socialImage, SITE_URL).href,
  width: 1210,
  height: 634,
  type: "image/webp",
  alt: "El Yunque x Erick Vargas - Desarrollo de software a la medida",
} as const;

export const PAGE_META = {
  home: {
    path: "/",
    // 59 caracteres: evita cortes en Google y ataca intención comercial + marca
    title: "Desarrollo de Software a la Medida | Erick Vargas · El Yunque",
    // 155 caracteres: integra ERP, web, apps, Playa del Carmen, Riviera Maya y México sin repetir el título
    description:
      "Creamos sistemas ERP, sitios web y aplicaciones móviles para PYMES. Ingeniero Full-Stack en Playa del Carmen y Riviera Maya con atención remota en México.",
    keywords: [
      "desarrollo de software a la medida",
      "desarrollo web Playa del Carmen",
      "ingeniero de software Playa del Carmen",
      "desarrollo web Riviera Maya",
      "desarrollador full stack México",
      "desarrollo de aplicaciones móviles",
      "software empresarial ERP a la medida",
      "sitios web para PYMES",
      "refactorización de software",
      "automatización de procesos",
      "Erick Daniel Vargas Corona",
      "Erick Vargas",
      "El Yunque",
    ],
  },
  privacy: {
    path: "/aviso-de-privacidad",
    title: "Aviso de Privacidad | El Yunque x Erick Vargas",
    description:
      "Consulta cómo El Yunque x Erick Vargas recopila, protege y trata tus datos personales conforme a la legislación aplicable en México.",
    noindex: true,
  },
  terms: {
    path: "/terminos-y-condiciones",
    title: "Términos y Condiciones | El Yunque x Erick Vargas",
    description: `Conoce los términos de uso de ${domain} y las condiciones generales para contratar servicios de desarrollo de software a la medida.`,
    noindex: true,
  },
} as const;
