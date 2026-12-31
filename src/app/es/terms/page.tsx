import type { Metadata } from "next";
import Link from "next/link";
import { localizedMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedMetadata(
  "/terms",
  "es",
  "Términos del servicio",
  "Los términos para usar los productos y servicios de N3xUs Konc3pt'z.",
);

export default function TerminosPage() {
  return (
    <main className="container section prose-page">
      <p className="eyebrow">N3xUs Konc3pt'z / Legal</p>
      <h1 className="mt-3 text-3xl font-semibold">Términos del servicio</h1>
      <p className="mt-2 text-sm text-slate-400">Última actualización: 25 de noviembre de 2026.</p>
      <p className="mt-2 text-sm text-slate-400">
        Esta es una traducción de cortesía; en caso de conflicto, prevalece la{" "}
        <Link href="/terms">versión en inglés</Link>.
      </p>

      <h2>Servicios</h2>
      <p>
        N3xUs Konc3pt'z ofrece diseño web, desarrollo web, bots a la medida, hosting y productos
        digitales. Los precios de este sitio son precios finales. El trabajo de proyecto se define
        y se cotiza por escrito antes de comenzar; el precio del sitio es el precio del servicio
        tal como se describe.
      </p>

      <h2>Productos digitales</h2>
      <p>
        Los productos digitales se entregan como archivos después del pago. Su licencia es personal
        e intransferible, salvo que la página del producto indique lo contrario. No puede revender
        ni redistribuir los archivos. Los enlaces de descarga están firmados, vencen a los cinco
        minutos y se verifican contra sus pedidos pagados.
      </p>

      <h2>Cuentas</h2>
      <p>
        Usted es responsable de mantener seguras las credenciales de su cuenta y de la actividad
        realizada con ella. Podemos suspender o cerrar cuentas que abusen del servicio, intenten
        acceder a los datos de otros clientes o infrinjan la ley.
      </p>

      <h2>Uso aceptable</h2>
      <p>
        No use nuestros servicios para infringir la ley, acosar o engañar a nadie, ni distribuir
        malware. Los bots y plantillas que construimos para usted no deben usarse para enviar spam
        ni para hacerse pasar por otra persona o negocio.
      </p>

      <h2>Limitación de responsabilidad</h2>
      <p>
        Nuestros servicios se ofrecen tal cual. En la medida en que la ley lo permite, nuestra
        responsabilidad por cualquier reclamo se limita al monto que usted pagó por el servicio en
        cuestión.
      </p>

      <h2>Cambios</h2>
      <p>
        Podemos actualizar estos términos; la fecha de arriba muestra la versión más reciente.
        Seguir usando el sitio después de un cambio significa que usted acepta los nuevos términos.
      </p>

      <h2>Contacto</h2>
      <p>
        N3xUs Konc3pt'z — <a href="mailto:j.socarras@n3xuskonc3ptz.com">j.socarras@n3xuskonc3ptz.com</a>,
        teléfono <a href="tel:+12102751837">210-275-1837</a>.
      </p>
    </main>
  );
}
