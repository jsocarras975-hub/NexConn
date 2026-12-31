import type { Metadata } from "next";
import Link from "next/link";
import { localizedMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedMetadata(
  "/privacy",
  "es",
  "Política de privacidad",
  "Cómo N3xUs Konc3pt'z recopila, usa y protege su información, y las opciones que usted tiene sobre sus datos.",
);

export default function PrivacidadPage() {
  return (
    <main className="container section prose-page">
      <p className="eyebrow">N3xUs Konc3pt'z / Legal</p>
      <h1 className="mt-3 text-3xl font-semibold">Política de privacidad</h1>
      <p className="mt-2 text-sm text-slate-400">Última actualización: 25 de noviembre de 2026.</p>
      <p className="mt-2 text-sm text-slate-400">
        Esta es una traducción de cortesía; en caso de conflicto, prevalece la{" "}
        <Link href="/privacy">versión en inglés</Link>.
      </p>

      <h2>Qué recopilamos</h2>
      <p>
        Cuando usted crea una cuenta, recopilamos su nombre, su dirección de correo electrónico y
        una contraseña cifrada con hash. Cuando compra un producto o paga una factura, recopilamos
        los datos del pedido y del pago necesarios para completarlo; los datos de la tarjeta los
        procesa Stripe y nunca se guardan en nuestros servidores. Cuando nos contacta o abre un
        ticket de soporte, conservamos su mensaje y nuestra respuesta. También usamos analítica de
        tráfico anónima propia (ver más abajo).
      </p>

      <h2>Cómo la usamos</h2>
      <p>
        Su información se usa para operar el estudio: completar pedidos, entregar archivos de
        productos, responder solicitudes de soporte, enviar facturas y recibos, y mejorar el
        sitio. No vendemos su información ni la compartimos con anunciantes.
      </p>

      <h2>Analítica de tráfico</h2>
      <p>
        Medimos las visitas a nuestras páginas públicas con nuestra propia analítica de primera
        parte. Cada vista de página registra la ruta, el sitio de referencia, el país y un hash
        con sal de su dirección IP — nunca la dirección en sí, y nunca una cookie. No se carga
        ningún rastreador de terceros. La analítica solo funciona si usted la acepta en el aviso
        de cookies; puede cambiar su elección en cualquier momento borrando los datos del sitio
        en su navegador y volviendo a visitarlo.
      </p>

      <h2>Sus opciones</h2>
      <p>
        En la <Link href="/es/portal/settings">configuración de su cuenta</Link> puede descargar una
        copia de todo lo que guardamos sobre usted, y puede eliminar su cuenta. Eliminar su cuenta
        borra sus tickets, proyectos y mensajes; sus pedidos y facturas conservan solo su registro
        financiero, sin vínculo con usted, como estamos obligados a conservarlo por motivos
        fiscales. También puede escribirnos a{" "}
        <a href="mailto:j.socarras@n3xuskonc3ptz.com">j.socarras@n3xuskonc3ptz.com</a> para pedir
        una copia o la eliminación de sus datos.
      </p>

      <h2>Seguridad</h2>
      <p>
        Las contraseñas se guardan con hash, las sesiones están firmadas y son HTTP-only, y los
        archivos de productos se entregan mediante URL firmadas de corta duración que se verifican
        contra los pedidos pagados. Ningún sistema es perfecto; si cree que su cuenta fue
        comprometida, restablezca su contraseña y contáctenos.
      </p>

      <h2>Contacto</h2>
      <p>
        N3xUs Konc3pt'z — <a href="mailto:j.socarras@n3xuskonc3ptz.com">j.socarras@n3xuskonc3ptz.com</a>,
        teléfono <a href="tel:+12102751837">210-275-1837</a>.
      </p>
    </main>
  );
}
