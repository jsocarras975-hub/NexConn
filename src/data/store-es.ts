// Spanish store product copy, keyed by slug (phase 3, 2026-12-31).
// Product names/descriptions live in the database in English; this map
// supplies the Spanish name/summary/description/includes for the known
// catalog. A product added later in the admin panel falls back to its
// English copy on /es pages until an entry is added here — same fallback
// pattern as services (src/data/studio-es.ts). Prices always come from
// the database/catalog, never from this file.

export type StoreProductEs = {
  name: string;
  summary: string;
  description: string;
  includes: string[];
};

export const STORE_PRODUCTS_ES: Record<string, StoreProductEs> = {
  "advanced-discord-economy-bot-template": {
    name: "Plantilla de bot de economía para Discord",
    summary:
      "El mismo patrón con Postgres que usamos en servidores de clientes, sin marca privada. Comandos slash, una moneda con salidas, inventario y una superficie de administración segura para moderación. Usted pone el token y las reglas.",
    description:
      "El mismo patrón con Postgres que usamos en servidores de clientes, sin marca privada. Comandos slash, una moneda con salidas, inventario y una superficie de administración segura para moderación. Usted pone el token y las reglas. Incluye el código fuente en Discord.js, el esquema de Postgres con datos iniciales, los módulos de economía, tienda y trabajos, comandos de administración y configuración, y notas de implementación para un VPS o nuestro hosting. Licencia para una producción.",
    includes: [
      "Código fuente en Discord.js",
      "Esquema de Postgres + datos iniciales",
      "Módulos de economía, tienda y trabajos",
      "Comandos de administración y configuración",
      "Notas de implementación para un VPS o nuestro hosting",
    ],
  },
  // The live DB slug is still the pre-rename one; map both so the Spanish
  // copy survives the seed rename to terminal-ui-kit-react.
  "cyberpunk-ui-component-kit-react": {
    name: "Kit de interfaz Terminal — React",
    summary:
      "El lenguaje de componentes de este estudio, empaquetado. IBM Plex, bordes finos, radios concéntricos, verde señal usado una sola vez. Botones, campos, pestañas, filas de datos y una paleta de comandos.",
    description:
      "El lenguaje de componentes de este estudio, empaquetado. IBM Plex, bordes finos, radios concéntricos, verde señal usado una sola vez. Botones, campos, pestañas, filas de datos y una paleta de comandos. Incluye componentes en React + Tailwind v4, archivo de tokens (CSS @theme), el patrón de paleta de comandos, una página de panel de ejemplo y notas de uso. Licencia para una producción.",
    includes: [
      "Componentes en React + Tailwind v4",
      "Archivo de tokens (CSS @theme)",
      "Patrón de paleta de comandos",
      "Página de panel de ejemplo",
      "Notas de uso",
    ],
  },
  "telegram-auto-responder-script": {
    name: "Respondedor automático de Telegram",
    summary:
      "Un script enfocado para tiendas y mesas de comunidad que necesitan una primera respuesta confiable, un menú de botones y un camino hacia una persona. Registro incluido. Amplíelo o déjelo así.",
    description:
      "Un script enfocado para tiendas y mesas de comunidad que necesitan una primera respuesta confiable, un menú de botones y un camino hacia una persona. Registro incluido. Amplíelo o déjelo así. Incluye el script del bot con ejemplo de variables de entorno, configuración de menú y horarios, traspaso a un chat humano, límite básico de velocidad e instrucciones de ejecución. Licencia para una producción.",
    includes: [
      "Script del bot + ejemplo de variables de entorno",
      "Configuración de menú y horarios",
      "Traspaso a un chat humano",
      "Límite básico de velocidad",
      "Instrucciones de ejecución",
    ],
  },
  "n3xus-premium-dark-mode-css-theme": {
    name: "Tema CSS oscuro N3xUs",
    summary:
      "Un tema solo en CSS para sitios que necesitan oscurecerse sin un rediseño. Casi negro, tipografía hueso, señal salvia. Funciona como capa inicial sobre un documento sin clases o con pocas clases.",
    description:
      "Un tema solo en CSS para sitios que necesitan oscurecerse sin un rediseño. Casi negro, tipografía hueso, señal salvia. Funciona como capa inicial sobre un documento sin clases o con pocas clases. Incluye theme.css con tokens, superposición de grano opcional, estilos de formularios y tablas, y protecciones de movimiento reducido. Licencia para una producción.",
    includes: [
      "theme.css con tokens",
      "Superposición de grano opcional",
      "Estilos de formularios y tablas",
      "Protecciones de movimiento reducido",
    ],
  },
};

STORE_PRODUCTS_ES["terminal-ui-kit-react"] = STORE_PRODUCTS_ES["cyberpunk-ui-component-kit-react"];

// DB category labels shown as eyebrows on product pages.
export const STORE_CATEGORY_ES: Record<string, string> = {
  "Digital goods": "Productos digitales",
  Bots: "Bots",
  "UI Kits": "Kits de interfaz",
  Scripts: "Scripts",
  Themes: "Temas",
  Templates: "Plantillas",
};
