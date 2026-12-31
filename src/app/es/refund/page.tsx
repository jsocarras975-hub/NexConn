import type { Metadata } from "next";
import Link from "next/link";
import { localizedMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedMetadata(
  "/refund",
  "es",
  "Política de reembolsos",
  "Cuándo N3xUs Konc3pt'z reembolsa productos digitales y trabajo de proyecto, y cómo solicitar un reembolso.",
);

export default function ReembolsosPage() {
  return (
    <main className="container section prose-page">
      <p className="eyebrow">N3xUs Konc3pt'z / Legal</p>
      <h1 className="mt-3 text-3xl font-semibold">Política de reembolsos</h1>
      <p className="mt-2 text-sm text-slate-400">Última actualización: 25 de noviembre de 2026.</p>
      <p className="mt-2 text-sm text-slate-400">
        Esta es una traducción de cortesía; en caso de conflicto, prevalece la{" "}
        <Link href="/refund">versión en inglés</Link>.
      </p>

      <h2>Productos digitales</h2>
      <p>
        Como los productos digitales se entregan de inmediato como archivos descargables, por lo
        general no ofrecemos reembolsos una vez que el archivo se descargó. Si el archivo está
        dañado, no coincide con su descripción o se le cobró dos veces, contáctenos dentro de los
        14 días posteriores a la compra y lo corregiremos o le haremos el reembolso.
      </p>

      <h2>Trabajo de proyecto</h2>
      <p>
        En proyectos de diseño, desarrollo y bots, los depósitos no son reembolsables una vez que
        el trabajo comenzó, porque el trabajo es a la medida y no puede revenderse. Si no podemos
        entregar lo acordado, reembolsaremos la parte no utilizada de su pago.
      </p>

      <h2>Hosting</h2>
      <p>
        El hosting se factura mensualmente. Cancele en cualquier momento; conserva el servicio
        hasta el final del mes pagado y no se le cobra de nuevo. No reembolsamos meses parciales.
      </p>

      <h2>Cómo solicitar un reembolso</h2>
      <p>
        Escriba a <a href="mailto:j.socarras@n3xuskonc3ptz.com">j.socarras@n3xuskonc3ptz.com</a> con
        su número de pedido y qué salió mal, o abra un ticket de soporte desde su portal.
        Procuramos responder dentro de dos días laborables. Los reembolsos aprobados se devuelven
        al método de pago original dentro de 5–10 días laborables.
      </p>
    </main>
  );
}
