import type { Metadata } from "next";
import Link from "next/link";
import CyclingHero from "@/components/CyclingHero";
import CalculatorWorkspace from "@/components/CalculatorWorkspace";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Talla de Bicicleta, Tablas de Marcas y Comparativas`,
  description:
    "Calcula tu talla exacta de bicicleta según estatura, entrepierna y modalidad (MTB, carretera, gravel, urbana, eléctrica, plegable o infantil) con tablas de fabricantes y comparativas en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "MTB 29\" / 27.5\": Entrepierna (cm) × 0,21 = Talla en pulgadas",
  "Carretera & Gravel: Entrepierna (cm) × 0,665 = Talla en cm",
  "Altura exacta de sillín (LeMond): Entrepierna × 0,885 cm",
  "Canyon talla grande (2XS–2XL) · Trek ofrece talla puente M/L",
  "Infantiles: 12\" (85-100 cm) · 16\" (100-120 cm) · 20\" (120-135 cm)",
  "E-Bike legal Europa (EPAC): 250W nominal y asistencia hasta 25 km/h",
];

const TICKER_ROW_2 = [
  "Garmin Edge 540 / 840 / 1040 · Radar Varia RTL515 · iGPSPORT BSC200",
  "Giro Agilis MIPS · POC Omne Air · Abus HUD-Y · Bell · Fox",
  "Selle Italia SLR Boost · Brooks B17 · Ergon · Suntour SP12 NCX",
  "Shimano PD-M520 · PD-EH500 · Look Keo · Crankbrothers M19",
  "Wahoo KICKR Core · Garmin Tacx Flux 2 · Elite Suito-T · Zwift",
  "Magicshine Evo 1700 · Pro Bike Tool 2-20 Nm · Xiaomi Air Compressor 2",
  "Amazon.es (España: charlielingan-21) y Amazon.com (USA/Latam: charlielingan-20)",
];

const COMMON_MISTAKES = [
  {
    pair: "Elegir bicicleta únicamente por estatura ignorando la entrepierna",
    verdict: "ERROR FRECUENTE",
    reason:
      "Dos ciclistas de 1,75 m pueden diferir en 6 cm de pierna. La entrepierna determina el tubo del sillín, el retroceso y evita dolores de rodilla o lumbares.",
  },
  {
    pair: "Comprar una talla M estándar en Canyon sin revisar su tabla oficial",
    verdict: "TALLA GRANDE",
    reason:
      "Canyon utiliza rangos más altos que la media europea: muchos ciclistas de 1,75 m que usan M en Orbea o Trek corresponden a talla S en Canyon.",
  },
  {
    pair: "Comprar una bici infantil más grande 'para que le dure varios años'",
    verdict: "RIESGO DE CAÍDA",
    reason:
      "Si el niño no apoya ambas punteras en el suelo ni alcanza con facilidad las manetas de freno, pierde seguridad y confianza desde el primer día.",
  },
  {
    pair: "Apretar potencia, tija o manillar de carbono 'a ojo' sin dinamométrica",
    verdict: "FISURA CUADRO",
    reason:
      "Los componentes de carbono exigen pares exactos de 4 a 6 Nm. Una llave dinamométrica 2-20 Nm (como Pro Bike Tool o Topeak) evita roturas costosas.",
  },
  {
    pair: "Instalar un sillín ancho en postura deportiva (o estrecho en bici urbana)",
    verdict: "ADORMICIMIENTO",
    reason:
      "El ancho del sillín (130, 143 o 155 mm) debe corresponder a la distancia entre tus huesos isquiones y al ángulo de inclinación de tu espalda.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cómo puedo saber mi talla exacta de bicicleta si estoy justo entre dos tallas?",
    a: "Usa nuestra Calculadora Biomecánica arriba con tu medida real de entrepierna. Si caes en el límite entre dos tallas, elige la talla menor para una conducción más ágil y deportiva (ajustable con una potencia 10–20 mm más larga) o la talla mayor si priorizas comodidad, espalda más erguida y rutas largas de Gran Fondo.",
  },
  {
    q: "¿Por qué la altura del sillín se calcula multiplicando la entrepierna por 0,885?",
    a: "Es el estándar biomecánico de LeMond/Hinault medido desde el centro del eje de pedalier hasta la parte superior central del sillín siguiendo el tubo vertical. Permite una extensión óptima de rodilla (~140°–145°) evitando sobrecarga rotuliana (sillín bajo) o dolor posterior/balanceo de cadera (sillín alto).",
  },
  {
    q: "¿Las bicicletas de marcas como Orbea, Trek o Canyon se venden en Amazon?",
    a: "La mayoría de bicicletas de gama media-alta de esas marcas se distribuyen en tiendas especializadas o venta directa, por eso nuestras guías de esos fabricantes se centran en sus tablas de medidas oficiales. En Amazon sí encontrarás bicicletas completas superventas (Moma Bikes, Hitway, Dahon, Schwinn, Hiland, Engwe, RoyalBaby) y casi todo el catálogo oficial de cascos, sillines, pedales, GPS Garmin, rodillos y herramientas.",
  },
  {
    q: "¿Cómo funcionan los botones de Amazon.es y Amazon.com en QueTallaDeBici.com?",
    a: "Detectamos automáticamente tu región para abrir la tienda más conveniente en envío y garantía: España y Europa abren Amazon.es (tag charlielingan-21) y Estados Unidos/Latinoamérica abren Amazon.com (tag charlielingan-20), con un botón junto a cada enlace para cambiar de tienda en un clic.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const featuredAmazon = [
    FEATURED_AMAZON_CATALOG["ciclocomputadores-gps-sensores"][0],
    FEATURED_AMAZON_CATALOG["sillines-potencias-biomecanica"][0],
    FEATURED_AMAZON_CATALOG["herramientas-mecanica-limpieza"][0],
    FEATURED_AMAZON_CATALOG["bombas-cubiertas-antirrobos"][0],
  ];

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Calculadora orientativa de talla de bicicleta según estatura, entrepierna, modalidad y tablas de fabricantes, junto con guías y comparativas reales de ciclismo en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. CYCLING HERO */}
      <CyclingHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-slate-200 bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-slate-900"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-xs font-semibold text-slate-500"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE BIKE SIZE CALCULATOR + 14 BRAND SIZE TABLES */}
      <CalculatorWorkspace />

      {/* 4. MANDATORY PHOTO GALLERY: ONLY THE 20 FLAGSHIP TRANSACTIONAL ARTICLES WITH REAL <100 KB WEBP PHOTOS */}
      {photoComparisons.length > 0 && (
        <section id="comparativas-destacadas" className="wrap scroll-mt-24 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Comparativas y Análisis Estrella</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Guías de Compra Destacadas en Amazon ({photoComparisons.length})
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Selección visual de nuestros análisis comerciales y rankings más completos de bicicletas, cascos, sillines, pedales, ciclocomputadores GPS, luces, rodillos y herramientas con modelos reales de Amazon.
              </p>
            </div>
            <Link href="/guias/" className="font-mono text-xs font-bold text-[#059669] hover:underline">
              Explorar todo el catálogo →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <article
                key={art.slug}
                data-reveal
                className="bike-card spot flex flex-col overflow-hidden"
              >
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase">
                    <span className="text-[#d97706]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <span className="text-slate-400">{art.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#d97706]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {art.metaDescription}
                  </p>
                  <div className="mt-3 border-t border-slate-100 pt-2.5">
                    <Link href={`/${art.slug}/`} className="font-mono text-[11px] font-bold text-[#059669] hover:underline">
                      Ver análisis completo →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. COMMON SIZING & SETUP MISTAKES MATRIX */}
      <section className="border-y border-slate-200 bg-[#0b111c] py-16 text-white">
        <div className="wrap">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
            Evita Devoluciones y Lesiones
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            5 errores caros al elegir talla o componentes de bicicleta
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {COMMON_MISTAKES.map((m) => (
              <div
                key={m.pair}
                data-reveal
                className="rounded-2xl border border-white/10 bg-[#111827] p-5"
              >
                <span className="inline-block rounded-full bg-amber-500/20 px-2.5 py-1 font-mono text-[10px] font-bold text-[#fbbf24]">
                  {m.verdict}
                </span>
                <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-white">
                  {m.pair}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{m.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE 10 THEMATIC CLUSTERS / SILOS */}
      <section className="wrap py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Arquitectura de 10 Especialidades</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explora nuestras categorías de ciclismo y tallaje
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}/`}
              data-reveal
              className="bike-card spot flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{c.icon}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    {clusterCounts.get(c.id) || 0} activas
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-slate-900">
                  {c.shortName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {c.description}
                </p>
              </div>
              <span className="mt-4 font-mono text-[11px] font-bold text-[#d97706]">
                Ver silo completo →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FEATURED INFORMATIONAL GUIDES + DIRECT AMAZON SELECTION */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="eyebrow">Guías Biomecánicas y Técnicas</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              Guías esenciales para ajustar tu bicicleta
            </h2>
            <div className="mt-6 space-y-4">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="bike-card block p-5"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[#059669]">
                    <span>Guía Técnica</span>
                    <span className="text-slate-400">{art.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-slate-900 hover:text-[#d97706]">
                    {art.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="eyebrow">Selección Verificada en Amazon</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              Equipamiento imprescindible calidad-precio
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {featuredAmazon.map((item) => (
                <AmazonProductCard key={item.id} compact product={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOME FAQS */}
      <section className="wrap py-16">
        <div className="mx-auto max-w-4xl">
          <span className="eyebrow">Dudas Frecuentes</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            Preguntas clave sobre tallas de bicicleta y accesorios
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="rounded-2xl border border-slate-200 bg-white p-5 open:border-amber-400"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900">
                  <span className="mr-2 text-[#d97706]">+</span>
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
