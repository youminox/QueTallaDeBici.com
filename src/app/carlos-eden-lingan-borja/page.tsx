import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Información oficial del propietario, propósito biomecánico y dirección editorial de QueTallaDeBici.com, proyecto fundado por Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja — Propietario de ${SITE_DOMAIN}`,
    description:
      "Titularidad verificada, misión en tallaje de bicicletas y biomecánica, trayectoria empresarial y contacto directo de QueTallaDeBici.com.",
  },
};

export default function CarlosEdenLinganBorjaOwnerPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Titularidad y Dirección Editorial de ${SITE_DOMAIN} — Carlos Eden Lingan Borja`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      knowsAbout: [
        "Cálculo de talla de bicicleta por altura y entrepierna",
        "Geometrías Stack y Reach de fabricantes de ciclismo",
        "Biomecánica básica aplicada al sillín, potencia y pedales",
        "Comparativas de bicicletas y accesorios ciclistas en Amazon",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Carbon-Amber Cycling Hero Stage (Layout Variant 1) */}
      <section className="cycling-stage border-b border-slate-800">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap max-w-4xl py-14 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#fbbf24]/35 bg-[#fbbf24]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#fbbf24]">
            Identidad del Propietario · E-E-A-T · {SITE_DOMAIN}
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Carlos Eden Lingan Borja{" "}
            <span className="text-[#fbbf24]">(Charlie Lingan)</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Fundador, propietario legal y director editorial de{" "}
            <strong className="text-white">{SITE_DOMAIN}</strong>, plataforma en español dedicada
            al cálculo preciso de talla de bicicleta por estatura, entrepierna y modalidad,
            tablas reales de fabricantes, biomecánica aplicada y comparativas de equipamiento
            ciclista.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-slate-200">
            <span className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
              Titular: <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong>
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
              Ubicación: <strong className="text-white">{LEGAL_OWNER.address}</strong>
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
              Correo: <strong className="text-[#34d399]">info@charlielingan.com</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Variant 1: Focused Single-Column Editorial Flow with Distinct Visual Cards */}
      <div className="wrap max-w-4xl space-y-8 py-12 sm:py-16">
        {/* 1. Clear Owner Identity & Compliance */}
        <section className="bike-card p-6 sm:p-9">
          <span className="eyebrow">Transparencia y Autoría Verificable</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Propiedad legal y responsabilidad editorial detrás de QueTallaDeBici.com
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              Para total claridad de nuestros lectores, anunciantes y socios comerciales, dejamos
              constancia expresa de que <strong>quetalladebici.com</strong> es propiedad de{" "}
              <strong>
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              , fundador, propietario legal y director editorial responsable de la supervisión
              técnica, la publicación de calculadoras y la integridad de todas las comparativas
              del portal.
            </p>
            <p>
              Esta página pública refleja nuestro compromiso estricto con las políticas de{" "}
              <strong>Google AdSense</strong>, el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
              Agreement) y las directrices <strong>E-E-A-T</strong> de Google. Cada guía de
              bicicletas, cascos, sillines, pedales, GPS o rodillos se redacta con independencia
              editorial y total transparencia sobre nuestra participación en el programa de
              afiliados.
            </p>
          </div>
        </section>

        {/* 2. Real Purpose Adapted to Cycling Sizing & Biomechanics */}
        <section className="bike-card p-6 sm:p-9">
          <span className="eyebrow">Misión en Biomecánica y Geometría Ciclista</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Por qué construimos QueTallaDeBici.com para calcular tu talla de bicicleta con rigor biomecánico
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              Elegir una bicicleta con un cuadro demasiado grande o demasiado pequeño no solo
              arruina la experiencia sobre dos ruedas: provoca sobrecargas cervicales, dolor
              lumbar, adormecimiento de manos, molestias de rodilla y devoluciones complicadas
              cuando se compra por internet. Además, una talla &quot;M&quot; de montaña en un
              fabricante rara vez equivale exactamente al mismo <em>Stack</em>, <em>Reach</em> o
              tubo vertical en una bici de carretera, gravel o e-bike de otra marca.
            </p>
            <p>
              QueTallaDeBici.com nació para resolver ese problema con herramientas prácticas:
              combinamos altura total, longitud real de entrepierna (fórmula biomecánica 0.885
              para la altura del sillín), modalidad de uso y tablas reales de fabricantes como
              Orbea, Trek, Specialized, Giant/Liv, Canyon, Scott y Decathlon. Con ello ayudamos a
              cada ciclista a tomar decisiones informadas con datos claros, análisis honestos y
              comparativas útiles de bicis y accesorios que ahorran tiempo, lesiones y dinero.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/calculadora-talla/" className="btn btn-amber text-sm">
              Usar la Calculadora de Talla
            </Link>
            <Link
              href="/sobre-nosotros/"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-bold text-slate-800 transition-colors hover:border-[#10b981] hover:text-[#059669]"
            >
              Revisar Metodología Editorial
            </Link>
          </div>
        </section>

        {/* 3. Professional Business Trajectory Credential Card */}
        <section className="rounded-[22px] border border-slate-800 bg-[#0b111c] p-6 text-slate-200 shadow-lg sm:p-9">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#fbbf24]">
            Credenciales Profesionales del Fundador
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Experiencia empresarial de Charlie Lingan que sostiene a QueTallaDeBici.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Charlie Lingan desarrolla su actividad como emprendedor digital y constructor de
            marcas consolidadas, aplicando estándares de rigor operativo, claridad comercial y
            visión de largo plazo a cada proyecto que funda y administra.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#162032] p-5">
              <span className="inline-block rounded-md bg-[#fbbf24]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#fbbf24]">
                Trayectoria Digital
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">You Minox</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Referencia de negocio vinculada a proyectos digitales, marcas especializadas y
                estrategias editoriales propias.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#162032] p-5">
              <span className="inline-block rounded-md bg-[#10b981]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#34d399]">
                Construcción de Marca
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">Venzzio</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Iniciativa comercial consolidada dentro del recorrido emprendedor impulsado por
                Charlie Lingan.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#162032] p-5">
              <span className="inline-block rounded-md bg-[#0ea5e9]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
                Gestión Operativa
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">Proflimsa</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Respaldo empresarial asociado a la dirección comercial y crecimiento sostenido de
                marcas establecidas.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Official Personal Website Reference (SINGLE external dofollow link) */}
        <section className="bike-card border-[#10b981]/30 bg-gradient-to-br from-white to-emerald-50/40 p-6 sm:p-9">
          <span className="eyebrow">Perfil del Fundador</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            Dónde verificar la trayectoria personal del creador de QueTallaDeBici.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            Si deseas ampliar la información sobre el recorrido empresarial del propietario y
            explorar el resto de sus iniciativas digitales activas, puedes{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#059669] underline decoration-[#10b981] decoration-2 underline-offset-2 hover:text-[#0b111c]"
            >
              conocer más sobre Charlie Lingan
            </a>{" "}
            en su sitio oficial, donde reúne su biografía profesional y sus proyectos vigentes.
          </p>
        </section>

        {/* 5. Direct Official Contact */}
        <section className="bike-card border-[#f59e0b]/40 bg-gradient-to-br from-white to-amber-50/50 p-6 sm:p-9">
          <span className="eyebrow">Contacto Directo con el Titular</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            Escríbenos sobre tablas de fabricantes, biomecánica o consultas en QueTallaDeBici.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            ¿Has detectado una actualización de geometría en un cuadro reciente, quieres sugerir
            una nueva tabla de tallas o deseas plantear una consulta editorial o comercial
            relacionada con QueTallaDeBici.com? Escríbenos directamente a nuestro correo oficial:{" "}
            <a
              href="mailto:info@charlielingan.com"
              className="font-bold text-[#d97706] underline decoration-[#f59e0b] decoration-2 underline-offset-2 hover:text-[#0b111c]"
            >
              info@charlielingan.com
            </a>
            .
          </p>
          <div className="mt-5">
            <a href="mailto:info@charlielingan.com" className="btn btn-emerald text-sm">
              Contactar a info@charlielingan.com
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
