import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Información legal, titularidad y datos de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-14">
      <span className="eyebrow">Información Legal</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Aviso Legal y Contacto — {SITE_DOMAIN}
      </h1>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          En cumplimiento de las normativas vigentes sobre servicios de la sociedad de la información y transparencia en internet, se informa que el presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad y está gestionado por:
        </p>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p><strong>Titular:</strong> {LEGAL_OWNER.name}</p>
          <p className="mt-1"><strong>Domicilio:</strong> {LEGAL_OWNER.address}</p>
          <p className="mt-1"><strong>Correo electrónico de contacto:</strong> {LEGAL_OWNER.email}</p>
          <p className="mt-1"><strong>Sitio web:</strong> {SITE_URL}</p>
        </div>

        <h2 className="pt-2 font-display text-2xl font-extrabold text-slate-900">Propiedad Intelectual</h2>
        <p>
          Los textos, cálculos orientativos, tablas comparativas, código fuente, diseño visual y fotografías generadas para {SITE_DOMAIN} están protegidos por la normativa de propiedad intelectual. Queda prohibida su reproducción total o parcial sin autorización expresa del titular. Las marcas comerciales citadas (Orbea, Trek, Garmin, Shimano, Giro, Wahoo, Amazon, etc.) pertenecen a sus respectivos propietarios y se mencionan únicamente con fines informativos y comparativos.
        </p>

        <h2 className="pt-2 font-display text-2xl font-extrabold text-slate-900">Exención de Responsabilidad Técnica</h2>
        <p>
          Las medidas arrojadas por la calculadora de talla y las guías biomecánicas tienen carácter orientativo. Cada ciclista presenta particularidades anatómicas (flexibilidad, lesiones previas, longitud de torso y brazos). Ante dudas médicas o dolores persistentes, consulta con un biomecánico profesional certificado o un especialista de salud.
        </p>
      </div>
    </div>
  );
}
