export const SERVICES = [
  {
    number: "01",
    slug: "software-a-medida",
    title: "Software a la medida",
    copy: "Herramientas internas y sistemas como ERP que se adaptan a los procesos de tu negocio.",
    intro:
      "Desarrollo herramientas digitales para PYMES que necesitan organizar operaciones, centralizar información o sustituir tareas manuales por flujos de trabajo claros.",
    audience:
      "Negocios cuyos procesos ya no se resuelven bien con hojas de cálculo o herramientas genéricas.",
    deliverables: [
      "Levantamiento de requerimientos y definición del alcance.",
      "Diseño de flujos y estructura de la solución.",
      "Desarrollo de módulos según las necesidades del negocio.",
      "Control de calidad y despliegue.",
    ],
    approach: [
      "Entender el proceso y las personas que usarán la herramienta.",
      "Priorizar necesidades y acordar alcance antes de desarrollar.",
      "Construir, revisar y ajustar la solución con base en los requerimientos.",
      "Probar y preparar el despliegue.",
    ],
  },
  {
    number: "02",
    slug: "paginas-web",
    title: "Páginas web",
    copy: "Sitios web completos, desde la definición de contenido hasta su desarrollo y despliegue.",
    intro:
      "Creo sitios web para negocios y profesionales que necesitan presentar sus servicios, explicar su propuesta y facilitar el contacto con sus clientes.",
    audience:
      "PYMES y profesionales que necesitan una presencia web clara, funcional y alineada con sus objetivos.",
    deliverables: [
      "Definición de la estructura y el contenido del sitio.",
      "Diseño e implementación de las páginas acordadas.",
      "Integración de formularios o funciones requeridas por el proyecto.",
      "Revisión de calidad y despliegue.",
    ],
    approach: [
      "Acordar objetivos, audiencia y contenido disponible.",
      "Definir la estructura de páginas y la experiencia de navegación.",
      "Desarrollar el sitio y revisar su funcionamiento.",
      "Preparar el despliegue y verificar las páginas publicadas.",
    ],
  },
  {
    number: "03",
    slug: "aplicaciones-moviles",
    title: "Aplicaciones móviles",
    copy: "Aplicaciones para resolver tareas concretas desde dispositivos móviles.",
    intro:
      "Desarrollo aplicaciones móviles a partir de las necesidades de sus usuarios, desde la definición de funciones hasta la implementación y las pruebas.",
    audience:
      "Equipos que necesitan ofrecer una experiencia móvil para consultar información, completar tareas o acceder a funcionalidades específicas.",
    deliverables: [
      "Definición de funciones y flujos principales.",
      "Implementación de pantallas y lógica de la aplicación.",
      "Integración con servicios y datos cuando el proyecto lo requiere.",
      "Pruebas y preparación para el despliegue según el alcance acordado.",
    ],
    approach: [
      "Identificar usuarios, objetivos y funciones prioritarias.",
      "Diseñar los flujos principales de uso.",
      "Desarrollar la aplicación e integrar los servicios acordados.",
      "Probar los casos de uso y preparar la entrega.",
    ],
  },
  {
    number: "04",
    slug: "refactorizacion",
    title: "Refactorización",
    copy: "Mejoras graduales para que un sistema existente sea más claro y fácil de mantener.",
    intro:
      "Reviso y mejoro código existente para atender problemas de mantenimiento, estructura o evolución sin perder de vista el comportamiento que el sistema ya necesita conservar.",
    audience:
      "Equipos que mantienen una aplicación existente y necesitan entender qué conviene mejorar antes de seguir ampliándola.",
    deliverables: [
      "Revisión del código y del contexto técnico disponible.",
      "Identificación y priorización de áreas de mejora.",
      "Cambios de estructura y mantenimiento acordados.",
      "Pruebas de calidad para revisar el comportamiento intervenido.",
    ],
    approach: [
      "Conocer el sistema, sus dependencias y sus restricciones.",
      "Acordar qué partes se revisarán y cómo validar los cambios.",
      "Aplicar mejoras de forma enfocada y revisar cada cambio.",
      "Documentar el trabajo realizado y los siguientes pasos sugeridos.",
    ],
  },
] as const;

export const PROJECTS = [
  {
    name: "FORJA / 001",
    title: "Este portafolio",
    type: "Sitio web profesional",
    source: "/images/banner.webp",
    detail:
      "Portafolio desarrollado para presentar servicios, proyectos y experiencia en desarrollo de software, con una navegación clara y un diseño enfocado en comunicar propuestas digitales.",
    tags: ["Astro", "TypeScript", "Vercel"],
  },
  {
    name: "FORJA / 002",
    title: "Munyaal",
    type: "Experiencia profesional",
    source: "/src/assets/images/munyaal.jpg",
    detail:
      "Prácticas profesionales en desarrollo de software, colaborando con un equipo en proyectos para clientes.",
    tags: ["React Native", "Expo", "Supabase"],
  },
  {
    name: "FORJA / 003",
    title: "Mujeres y Turismo",
    type: "Plataforma de investigación y diagnóstico",
    source: "/src/assets/images/observatorio.jpeg",
    detail:
      "Plataforma desarrollada a partir de la investigación de un grupo académico, con un test para recopilar información y herramientas para que las investigadoras revisen los datos.",
    tags: ["Next.js", "NestJS", "Postgres", "Neon"],
  },
  {
    name: "FORJA / 004",
    title: "Kinetic",
    type: "Desarrollo mobile full-stack",
    source: "/src/assets/images/kinetic.jpg",
    detail:
      "Aplicación móvil pensada para ayudar a personas nuevas en el mundo del fitness a evaluar su fuerza, encontrar lugares cercanos para entrenar y consultar ejercicios.",
    tags: ["React Native", "Expo", "Supabase"],
  },
] as const;

export const TECH_STACK = [
  ["TypeScript", "typescript"],
  ["Javascript", "javascript"],
  ["HTML", "html5"],
  ["CSS", "css3"],
  ["Node.js", "nodejs"],
  ["Astro", "astro"],
  ["Next.js", "nextjs"],
  ["Nest.js", "nestjs"],
  ["React", "react"],
  ["Vue", "vuejs"],
  ["PostgreSQL", "postgresql"],
  ["Docker", "docker"],
  ["Git", "git"],
  ["GitHub", "github"],
  ["Vercel", "vercel"],
] as const;
