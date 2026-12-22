import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Divulgación oficial del Programa de Afiliados de Amazon en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-14">
      <span className="eyebrow">Divulgación Comercial</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Aviso de Afiliados de Amazon — {SITE_DOMAIN}
      </h1>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
          <strong>Declaración oficial:</strong> En calidad de Afiliado de Amazon, <strong>{SITE_DOMAIN}</strong> obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
        </div>

        <p>
          <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address}, correo {LEGAL_OWNER.email}), participa en el Programa de Afiliados de Amazon EU (Amazon.es, identificador <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon Services LLC (Amazon.com, identificador <code>charlielingan-20</code>), programas de publicidad diseñados para ofrecer a los sitios web una vía de monetización mediante enlaces hacia las tiendas oficiales de Amazon.
        </p>

        <p>
          Cuando haces clic en un botón comercial de {SITE_DOMAIN} (todos debidamente marcados con <code>rel=&quot;nofollow sponsored&quot;</code>) y realizas una compra en Amazon, el precio que pagas es <strong>exactamente el mismo</strong>; la comisión la asume Amazon para sostener el mantenimiento gratuito de nuestra calculadora de tallas y nuestras guías técnicas.
        </p>

        <p>
          Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o sus filiales.
        </p>
      </div>
    </div>
  );
}
