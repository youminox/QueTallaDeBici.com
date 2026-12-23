import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#0b111c] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-[#fbbf24]">
                🚲
              </span>
              {SITE_DOMAIN}
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Guía técnica en español de cálculo de talla de bicicleta por estatura, entrepierna y geometría de fabricantes, biomecánica práctica y comparativas reales de bicicletas, cascos, sillines, pedales, GPS, luces, rodillos y herramientas en Amazon.
            </p>
            <p className="font-mono text-[11px] text-amber-300/90">
              Amazon.es (charlielingan-21) · Amazon.com (charlielingan-20)
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Categorías Principales
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="text-slate-400 hover:text-[#fbbf24]">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Equipamiento y Taller
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="text-slate-400 hover:text-[#fbbf24]">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Herramientas y Transparencia
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/calculadora-talla/" className="text-slate-400 hover:text-[#fbbf24]">
                  Calculadora de Talla y Tablas
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-slate-400 hover:text-[#fbbf24]">
                  Índice de Guías Activas
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="text-slate-400 hover:text-[#fbbf24]">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="text-slate-400 hover:text-[#fbbf24]">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="text-slate-400 hover:text-[#fbbf24]">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="text-slate-400 hover:text-[#fbbf24]">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="text-slate-400 hover:text-[#fbbf24]">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para el comprador.
          </p>
          <p className="mt-2 font-mono text-[11px] text-slate-400">
            © {new Date().getFullYear()} {SITE_DOMAIN} · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#fbbf24] underline decoration-[#fbbf24]/60 underline-offset-2 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-slate-300 underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
