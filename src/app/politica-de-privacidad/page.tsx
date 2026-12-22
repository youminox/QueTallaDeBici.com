import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-14">
      <span className="eyebrow">Protección de Datos</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Política de Privacidad — {SITE_DOMAIN}
      </h1>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          La presente Política de Privacidad describe cómo <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong> (correo de contacto: <strong>{LEGAL_OWNER.email}</strong>), titular del sitio web <strong>{SITE_DOMAIN}</strong>, recopila y protege la información durante tu navegación.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">1. Datos Recopilados</h2>
        <p>
          {SITE_DOMAIN} no requiere registro de cuenta ni solicita contraseñas para usar la calculadora de tallas o leer las guías. Si utilizas voluntariamente nuestro chat de asistencia online en español, almacenamos un identificador anónimo de sesión y el texto de las consultas para poder responder tus dudas técnicas sobre ciclismo y mejorar la calidad del servicio.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">2. Cookies, Publicidad y Enlaces de Afiliados</h2>
        <p>
          Utilizamos almacenamiento local del navegador únicamente para recordar tu preferencia de tienda Amazon (España o USA/Latinoamérica) y la sesión del chat. Asimismo, {SITE_DOMAIN} puede mostrar anuncios servidos por Google AdSense y enlaces hacia Amazon.es / Amazon.com, servicios de terceros que pueden aplicar sus propias cookies conforme a sus políticas de privacidad.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-slate-900">3. Derechos del Usuario</h2>
        <p>
          Puedes solicitar en cualquier momento el acceso, rectificación o supresión de cualquier consulta o dato vinculado a tu comunicación escribiendo a <strong>{LEGAL_OWNER.email}</strong> con el asunto &quot;Privacidad {SITE_DOMAIN}&quot;.
        </p>
      </div>
    </div>
  );
}
