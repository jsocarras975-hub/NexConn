// Spanish translations of the studio catalog content in src/data/studio.ts
// (added 2026-12-31). Keyed by slug so the database-managed catalog stays
// the source of truth for which services exist and what they cost — prices
// are never duplicated here. A service added in the admin panel without a
// translation entry falls back to its English name/pitch/deliverables on
// the Spanish pages until an entry is added below.

export const SERVICE_GROUPS_ES: Record<string, { name: string; blurb: string }> = {
  Build: { name: "Construir", blurb: "Sitios, aplicaciones y APIs: el producto en sí." },
  Automate: { name: "Automatizar", blurb: "Bots que hacen el trabajo repetitivo." },
  Host: { name: "Alojar", blurb: "Lo operamos, lo actualizamos y lo vigilamos." },
  Amplify: { name: "Impulsar", blurb: "Que lo encuentren, lo lean y le escriban." },
};

export type ServiceEs = { name: string; pitch: string; deliverables: string[] };

export const SERVICES_ES: Record<string, ServiceEs> = {
  "web-development": {
    name: "Desarrollo web",
    pitch:
      "Ingeniería full-stack para productos que tienen que lanzarse, crecer y mantenerse. React y Node en la superficie; Postgres, cuentas de usuario y APIs por debajo. Diseñamos la arquitectura antes de escribir la primera ruta.",
    deliverables: [
      "Arquitectura de aplicación full-stack",
      "Integración de APIs y endpoints a la medida",
      "Modelado de base de datos y migraciones",
      "Cuentas, roles y manejo de sesiones",
      "Presupuestos de rendimiento y Core Web Vitals",
      "Documentación de entrega y guía de despliegue",
    ],
  },
  "web-design": {
    name: "Diseño web",
    pitch:
      "Diseño de interfaces con la sobriedad de la imprenta y la precisión del producto. Empezamos por la tipografía, la superficie y un solo acento, y construimos páginas que convierten sin parecerse a las de todas las demás agencias.",
    deliverables: [
      "UI/UX para sitios comerciales o productos",
      "De bocetos a pantallas de alta fidelidad",
      "Integración de marca y combinación tipográfica",
      "Inventario de componentes para ingeniería",
      "Diseños pensados primero para el celular",
      "Especificación de movimiento (sutil e interrumpible)",
    ],
  },
  "responsive-web-design": {
    name: "Diseño web responsivo",
    pitch:
      "Reflujo, no encogimiento. Reconstruimos los diseños para que el texto, los botones y las imágenes se comporten primero a 390px y luego hacia arriba. Incluye pruebas entre navegadores: Safari, Chrome y Firefox.",
    deliverables: [
      "Pase de diseño pensado primero para celular",
      "Tipografía y espaciado fluidos",
      "Pruebas entre navegadores",
      "Auditoría de zonas táctiles (44px)",
      "Corrección de desbordes y orientación",
      "Estrategia de imágenes y medios (srcset)",
    ],
  },
  "landing-page": {
    name: "Página de aterrizaje (landing page)",
    pitch:
      "Una sola superficie, escrita con precisión, con una oferta clara, prueba y un formulario que sí envía. Texto, diseño y medición en un solo pase, sin carrusel de distracciones.",
    deliverables: [
      "Arquitectura de la oferta y textos",
      "Formulario de captación de clientes",
      "Estructura de secciones lista para pruebas A/B",
      "Analítica y eventos de conversión",
      "Carga rápida, sin scripts innecesarios",
      "Diseño pensado primero para el celular",
    ],
  },
  "website-work": {
    name: "Trabajo en su sitio web",
    pitch:
      "Un bloque definido de tiempo de ingeniería para sitios que ya están en vivo. Actualizaciones de seguridad, cambios de contenido, velocidad, o eso que ha estado posponiendo. El tiempo no usado no se acumula: usamos las tres horas.",
    deliverables: [
      "Actualizaciones de seguridad y dependencias",
      "Ediciones de contenido y diseño",
      "Pases de rendimiento",
      "Aislamiento y corrección de errores",
      "Respaldo antes de tocar producción",
      "Resumen escrito de lo que cambió",
    ],
  },
  "api-development": {
    name: "Desarrollo de APIs",
    pitch:
      "Primero los contratos: recursos, autenticación, límites de uso y errores. Después la implementación con pruebas y documentación, para que el siguiente ingeniero —incluido usted en el futuro— no tenga que descifrar una caja negra.",
    deliverables: [
      "Diseño REST o GraphQL",
      "Autenticación con tokens y sesiones",
      "Límites de uso y controles contra abuso",
      "Estrategia de versiones",
      "Documentación OpenAPI o de esquemas",
      "Entorno de pruebas (staging)",
    ],
  },
  "native-android-app-development": {
    name: "Desarrollo de aplicaciones Android nativas",
    pitch:
      "Una aplicación nativa de verdad para su negocio, no un sitio web disfrazado. Pedidos, reservas, lealtad o una herramienta que su equipo sí use, construida con el SDK de Android y firmada, lista para instalar. Es el mismo banco de trabajo que creó SuperFiles y RemotePhone.",
    deliverables: [
      "Aplicación Android nativa, sin envolturas web",
      "Pantallas diseñadas alrededor de su flujo de trabajo",
      "Base de datos local y almacenamiento sin conexión",
      "Inicio de sesión y notificaciones push",
      "APK de lanzamiento firmado, listo para instalar",
      "Apoyo para publicar en Google Play y entrega del código",
    ],
  },
  "discord-bots": {
    name: "Bots de Discord a la medida",
    pitch:
      "Un bot es un producto. Definimos comandos, permisos y modos de falla, y entregamos Discord.js con una base de datos real. IA opcional para soporte o bienvenida. El hosting va por separado si quiere que lo operemos nosotros.",
    deliverables: [
      "Comandos slash y permisos",
      "Moderación y registros",
      "Sistemas de economía y XP",
      "Colas de música o medios",
      "Integración de IA donde realmente aporta",
      "Panel de administración o canal de configuración",
    ],
  },
  "telegram-bots": {
    name: "Bots de Telegram a la medida",
    pitch:
      "Telegram es donde viven muchas comunidades y negocios. Construimos bots que administran grupos, reciben pagos y se comunican con sus otros sistemas, sin el mensaje de las 3 a.m. de que el bot se cayó.",
    deliverables: [
      "Administración de grupos y anti-spam",
      "Respuestas automáticas y menús",
      "Conexión con pasarelas de pago",
      "Integración de APIs",
      "Trabajos de difusión y resúmenes",
      "Registros y comandos de administración",
    ],
  },
  "premium-managed-bot-hosting": {
    name: "Hosting administrado para bots",
    pitch:
      "Los bots no son sitios web. Necesitan una conexión persistente, memoria aislada y un supervisor de procesos que se levante solo sin usted. Operamos cargas de Discord y Telegram con recursos dedicados, configuración segura de tokens y respaldos diarios del estado.",
    deliverables: [
      "CPU y memoria aislados",
      "Ubicación de procesos de baja latencia",
      "Reinicio automático si se cae",
      "Almacenamiento cifrado de tokens",
      "Respaldos diarios de estado y base de datos",
      "Vigilancia de disponibilidad y notas de incidentes",
    ],
  },
  "premium-managed-cloud-hosting": {
    name: "Hosting en la nube administrado",
    pitch:
      "Nosotros nos encargamos del servidor, el TLS, los respaldos y las actualizaciones. CDN global al frente, respaldos diarios detrás, y firewall y parches en medio. Hecho para los sitios y aplicaciones que diseñamos, o para los que usted ya tiene.",
    deliverables: [
      "CDN y política de caché agresiva",
      "TLS, firewall y ritmo de parches",
      "Respaldos diarios con reversión",
      "Monitoreo de disponibilidad",
      "Actualizaciones centrales y ajuste de rendimiento",
      "Respuesta a incidentes en horario laboral y más",
    ],
  },
  seo: {
    name: "Optimización para buscadores (SEO)",
    pitch:
      "Salud de rastreo, títulos, enlaces internos y un mapa de palabras clave atado a páginas que sí puede publicar. No vendemos mil enlaces. Hacemos que el sitio tenga sentido para Google y para la persona que llega.",
    deliverables: [
      "Mapa de palabras clave e intención",
      "Títulos, metadatos y encabezados en página",
      "Enlaces internos y arquitectura de información",
      "Correcciones técnicas de rastreo",
      "Datos estructurados donde sean honestos",
      "Plan de medición a 90 días",
    ],
  },
  "internet-marketing": {
    name: "Marketing en internet",
    pitch:
      "Estrategia, creatividad y medición en un solo ciclo. PPC, alineación de páginas de aterrizaje y eventos de conversión para que vea qué hizo el gasto, no un panel de vanidad.",
    deliverables: [
      "Estrategia de campaña",
      "Configuración y estructura de PPC",
      "Creatividad y alineación de la oferta",
      "Medición de conversiones",
      "Notas semanales de pulso",
      "Reglas para detener o escalar",
    ],
  },
  "social-media-marketing": {
    name: "Marketing en redes sociales",
    pitch:
      "Elegimos las dos superficies que importan, escribimos un mes de publicaciones y dejamos la medición puesta. Nativo de Discord y Telegram si ahí está su gente, no una cuadrícula genérica.",
    deliverables: [
      "Plan de canales y ritmo",
      "Conjunto de contenido de 30 días",
      "Guía de comunidad",
      "Pase de perfil y biografía",
      "UTM y medición",
      "Calendario de entrega",
    ],
  },
  "photography-videography": {
    name: "Fotografía y video",
    pitch:
      "Cobertura de producto, espacio y equipo con un flujo de postproducción. Fotografiamos para los diseños que ya hicimos, para que los recortes, el contraste y el color sí encajen.",
    deliverables: [
      "Fotografías de producto o espacio",
      "Video de marca en formato corto",
      "Color y retoque",
      "Exportaciones en tamaño web",
      "Archivos con derechos de uso claros",
      "Dirección en sitio opcional",
    ],
  },
};

export type WorkEs = { type: string; duration: string; summary: string };

export const WORK_ES: Record<string, WorkEs> = {
  "elite-crete-systems-south-tx-web-platform": {
    type: "Sistemas web",
    duration: "6 semanas",
    summary:
      "Una plataforma web para contratistas de pisos de alto rendimiento en el sur de Texas: especificaciones, ubicaciones y un camino de la consulta al trabajo.",
  },
  "nexus-moderation-bot": {
    type: "Sistemas de bots",
    duration: "Producto continuo",
    summary:
      "Un bot de Discord que hace dos trabajos bien: mantener la sala limpia y darle a la economía la profundidad suficiente para que la gente se quede.",
  },
  "wicked-smokes": {
    type: "Marca web",
    duration: "3 semanas",
    summary:
      "Una superficie comercial para una tienda de humo que necesitaba sentirse adulta: vidrio oscuro, acero, sin carnaval de neón.",
  },
  "zenith-automation": {
    type: "Web de sistemas",
    duration: "—",
    summary: "Una capa de operaciones para equipos ahogados en copiar y pegar entre herramientas.",
  },
  "crypto-pulse": {
    type: "Sistemas web",
    duration: "Sprint de I+D",
    summary: "Un tablero de pulso del mercado: pocos números, latencia honesta, sin adornos de casino.",
  },
  "galactic-nights": {
    type: "Marca web",
    duration: "2 semanas",
    summary: "Identidad del evento y sitio para la noche: cartel, boletos y dónde pararse.",
  },
  "neon-galactic-nights": {
    type: "Marca web",
    duration: "3 semanas",
    summary:
      "La temporada siguiente: un sistema de identidad más preciso y una página que puede alojar una serie, no una sola fecha.",
  },
  "n3xus-konc3pt-z": {
    type: "Sistemas de marca web",
    duration: "Reconstrucción",
    summary:
      "El sitio de la casa. Reconstruido desde una plantilla de ceros hasta un sistema operativo de estudio que sí trabaja.",
  },
};

export const PIPELINE_ES = [
  {
    n: "01",
    title: "Descubrimiento",
    body: "Un brief escrito: audiencia, restricciones, hosting y qué tiene que ser verdad en 90 días. Nada de Figma hasta que eso exista. Normalmente: un día laborable para responder y luego una llamada de 45 minutos si encaja.",
  },
  {
    n: "02",
    title: "Diseño",
    body: "Tokens, tipografía y páginas clave primero a 390px. Recibe pantallas que puede rechazar, no un tablero de inspiración. El diseño web en el catálogo cuesta $375; una página de aterrizaje, $150.",
  },
  {
    n: "03",
    title: "Ingeniería",
    body: "React, Node y Postgres, salvo que el trabajo diga otra cosa. Discord.js o la API de bots de Telegram cuando es un bot. URL de pruebas, migraciones, cuentas. El desarrollo web cuesta $675; un bot a la medida, $50.",
  },
  {
    n: "04",
    title: "Implementación",
    body: "TLS, respaldos y la primera semana de tráfico cubierta. Hosting del sitio $19.99/mes, hosting de bots $9.99/mes, o le entregamos el repositorio y la guía. No desaparecemos el día del lanzamiento.",
  },
];

// Faithful translations of the two existing reviews shown on the English
// home page — same people, same dates, nothing added.
export const TESTIMONIALS_ES = [
  {
    name: "Sarah J.",
    role: "Gerente de comunidad, Elite Gaming",
    date: "2026-07-22",
    quote:
      "El bot de Discord a la medida reemplazó tres bots públicos y una hoja de cálculo. La bienvenida es automática. Los registros de moderación son algo que sí puedo leer. La participación subió porque la gente dejó de esperar al personal.",
  },
  {
    name: "Marcus T.",
    role: "Fundador, CyberTrade",
    date: "2026-06-14",
    quote:
      "La plataforma que diseñaron para nosotros es tranquila y rápida. Oscura, específica, sin carnaval. El rendimiento aguantó un lanzamiento real. Los contrataría otra vez para la siguiente superficie.",
  },
];
