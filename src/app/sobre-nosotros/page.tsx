import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Conoce cómo investigamos tablas de tallas de bicicletas, cotas biomecánicas Stack/Reach y equipamiento ciclista real en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-14">
      <span className="eyebrow">Transparencia y E-E-A-T</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Sobre {SITE_DOMAIN} y Cómo Evaluamos los Productos
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
        <p>
          <strong>{SITE_DOMAIN}</strong> nace con una misión concreta: ayudar a ciclistas principiantes y experimentados de España y Latinoamérica a acertar a la primera con la talla de su bicicleta y a elegir componentes y accesorios compatibles sin desperdiciar dinero en devoluciones ni sufrir lesiones por una postura incorrecta.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">
          Nuestra Metodología Biomecánica y de Comparación
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Tablas oficiales contrastadas:</strong> Nuestras equivalencias de fabricantes (Orbea, Trek, Specialized, Giant/Liv, Canyon, Scott, Decathlon, Cannondale, Merida, BH, Cube, Bianchi, Moma Bikes y Schwinn) se basan en geometrías oficiales (Stack, Reach, tubo vertical y standover).
          </li>
          <li>
            <strong>Solo catálogo real verificado:</strong> Todas las fichas comerciales y comparativas analizan modelos existentes y comercializados en Amazon España y Amazon Estados Unidos/Latinoamérica, indicando con claridad sus puntos fuertes y limitaciones reales.
          </li>
          <li>
            <strong>Independencia editorial:</strong> Ninguna marca paga por alterar nuestros rankings o veredictos. La financiación proviene exclusivamente del Programa de Afiliados de Amazon y publicidad contextual.
          </li>
        </ul>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">
          Responsable Editorial y Contacto
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm">
          <p><strong>Titular del sitio web:</strong> {LEGAL_OWNER.name}</p>
          <p className="mt-1"><strong>Domicilio:</strong> {LEGAL_OWNER.address}</p>
          <p className="mt-1"><strong>Correo electrónico:</strong> {LEGAL_OWNER.email}</p>
          <p className="mt-1"><strong>Dominio:</strong> {SITE_DOMAIN}</p>
        </div>

        <p className="pt-2">
          <Link href="/calculadora-talla/" className="font-bold text-[#d97706] hover:underline">
            Ir a la Calculadora Orientativa de Talla →
          </Link>
        </p>
      </div>
    </div>
  );
}
