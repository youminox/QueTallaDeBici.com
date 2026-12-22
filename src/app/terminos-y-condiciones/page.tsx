import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso`,
  description: `Condiciones generales de acceso y uso de la calculadora y contenidos de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-14">
      <span className="eyebrow">Condiciones de Uso</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Términos y Condiciones — {SITE_DOMAIN}
      </h1>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong> ({LEGAL_OWNER.email}), implica la aceptación plena de los presentes Términos y Condiciones.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">1. Naturaleza Informativa y Orientativa</h2>
        <p>
          Los resultados de la calculadora de talla de bicicleta, equivalencias de fabricantes, guías de mantenimiento y comparativas comerciales tienen finalidad exclusivamente informativa. Los precios, disponibilidad, tallas en stock y condiciones de garantía de los productos enlazados corresponden exclusivamente a Amazon o al vendedor final correspondiente y pueden cambiar sin previo aviso.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">2. Uso Aceptable</h2>
        <p>
          El usuario se compromete a hacer un uso lícito de la web y del chat online, absteniéndose de realizar raspado masivo automatizado, ataques de denegación de servicio o reproducción no autorizada de las guías.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">3. Contacto</h2>
        <p>
          Para cualquier consulta legal o comercial relacionada con {SITE_DOMAIN}, puedes escribir directamente a <strong>{LEGAL_OWNER.email}</strong>.
        </p>
      </div>
    </div>
  );
}
