// Spanish translations of the About / Studio page content in
// src/data/studio.ts (PRINCIPLES, BILLING, STACK, FAQS, IN_SCOPE,
// OUT_OF_SCOPE), mirroring the English export shapes. PIPELINE_ES and
// TESTIMONIALS_ES already live in src/data/studio-es.ts — reuse those.

export const PRINCIPLES_ES = [
  {
    n: "01",
    title: "Estética, y luego invisible",
    body: "IBM Plex, casi negro, una sola señal verde salvia. Sin manchas de degradado, sin neón de banco de imágenes. Si una pantalla necesita un segundo acento para funcionar, el diseño está mal. El pase de tipografía va en el brief, no en una semana de pulido al final.",
  },
  {
    n: "02",
    title: "Código que sobrevive un año",
    body: "Postgres con respaldos, una URL de pruebas antes de producción, tokens guardados de forma segura y una guía de operación en el repositorio. Los trabajos del catálogo incluyen una ventana de parches de 30 días. Lo bonito que no se puede implementar es una maqueta, y no cobramos por maquetas.",
  },
  {
    n: "03",
    title: "Construir con usted, no sobre usted",
    body: "Un brief de cuatro preguntas (qué, presupuesto, plazo y notas) antes de los píxeles. Cortaremos una función que no cambie el resultado a 90 días. Los especialistas, si los hay, se nombran por escrito. No está comprando una capa de ventas.",
  },
];

export const BILLING_ES = [
  {
    title: "Proyecto",
    tag: "Alcance fijo",
    body: "Un brief escrito, un precio y una fecha. Del diseño a la implementación. Ideal cuando ya sabe cuál es el trabajo: un sitio, un bot o una tienda.",
    includes: [
      "Sesión de descubrimiento",
      "Diseño e ingeniería",
      "Cobertura de la semana de lanzamiento",
      "Ventana de parches de 30 días",
    ],
  },
  {
    title: "Iguala mensual",
    tag: "Mensual",
    body: "Hosting, bots y un bloque de horas después del lanzamiento. El hosting del catálogo cuesta $19.99/mes para sitios y $9.99/mes para bots; las igualas agregan un bloque de horas definido.",
    includes: [
      "Hosting administrado en la nube o para bots",
      "Actualizaciones programadas",
      "Cola prioritaria",
      "Nota mensual de estado",
    ],
  },
  {
    title: "Rescate",
    tag: "Tiempo y materiales",
    body: "Algo está en vivo y está fallando. Lo aislamos, lo parchamos y dejamos una guía de operación, sin reconstruir salvo que usted lo pida. El diagnóstico en 72 horas es el primer paso por defecto.",
    includes: [
      "Diagnóstico en 72 horas",
      "Respaldo antes de tocar nada",
      "Nota de causa raíz",
      "Proyecto posterior opcional",
    ],
  },
];

export const IN_SCOPE_ES = [
  "Sitios comerciales y tiendas en línea",
  "Interfaces de producto y herramientas internas",
  "Aplicaciones Android nativas",
  "Sistemas de Discord y Telegram",
  "APIs, procesos en segundo plano y Postgres",
  "Hosting administrado y vigilancia de procesos",
  "SEO y estructura de campañas",
];

export const OUT_OF_SCOPE_ES = [
  "Aplicaciones iOS nativas",
  "Impresión, empaques y moda",
  "Administración de gasto en medios pagados a gran escala",
];

export const STACK_ES = [
  { name: "React", note: "Sitios, aplicaciones y este sistema del estudio" },
  { name: "TypeScript", note: "El predeterminado. Menos sorpresas a las 3 a.m." },
  { name: "Node.js", note: "APIs, procesos en segundo plano, Discord.js y Telegram" },
  { name: "PostgreSQL", note: "Registros, CMS y todo lo que debe recordar" },
  { name: "Prisma", note: "Esquema y migraciones que podemos entregar" },
  { name: "Discord API", note: "Comandos slash, economía y moderación" },
  { name: "Telegram API", note: "Menús, mostradores de tienda y difusiones" },
  { name: "Stripe", note: "Cuando el dinero tiene que moverse" },
  { name: "Android SDK", note: "Aplicaciones nativas, firmadas y listas para Play" },
];

export const FAQS_ES = [
  {
    q: "¿Quién hace el trabajo en realidad?",
    a: "Juan Socarras, principal. Si un trabajo necesita un especialista (movimiento, fotografía o un segundo idioma), se nombra en el brief con su propio renglón. No está comprando una capa de ventas.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Inicie un proyecto: qué necesita (Construir, Automatizar, Alojar o Impulsar), rango de presupuesto, plazo y un párrafo de notas. Primera respuesta en 24 horas en días laborables. Si no somos los indicados, se lo decimos.",
  },
  {
    q: "¿Aceptan participación en la empresa o en los ingresos?",
    a: "No. Pago en efectivo por el trabajo. El hosting y las igualas son mensuales. Los productos digitales (plantilla de bot de economía de Discord $24.99, kit de interfaz $14.99) son una licencia para una producción, no una sociedad.",
  },
  {
    q: "¿Estos precios son finales?",
    a: "Sí: son precios finales, no puntos de partida. Diseño web $375, desarrollo web $675, bot de Discord o Telegram a la medida $50, página de aterrizaje $150, hosting administrado del sitio $19.99/mes. Las cuentas de usuario a la medida, las migraciones de datos o un segundo idioma se cotizan aparte como renglones separados, nunca como una factura sorpresa por el trabajo anunciado.",
  },
  {
    q: "¿Dónde están?",
    a: "Sur de Texas, America/Chicago. Escritorio de lunes a viernes, 09:00–18:00. Remoto por defecto. Fotografía en sitio o un apretón de manos, con cita. studio@n3xuskonc3ptz.com",
  },
  {
    q: "¿Pueden hacerse cargo de un sitio que no construyeron?",
    a: "Sí, con Rescate o Trabajo en su sitio web. Necesitamos acceso al repositorio o al hosting. No fingiremos que un enredo es un trabajo de dos horas. Primero el respaldo, luego una nota de causa raíz y después un precio para arreglarlo o reconstruirlo.",
  },
];
