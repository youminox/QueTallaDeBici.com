import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#0b111c] text-xs uppercase tracking-wider text-[#fbbf24]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td key={ci} className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] ||
    FEATURED_AMAZON_CATALOG["tallas-geometria-fabricantes"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha del modelo y rivales directos"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-16">
      <ReadingProgress />

      {/* Dual Header Variant: With Photo (ONLY 20 flagship transactional) vs Typographic Technical */}
      <header className="cycling-stage py-10 sm:py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#fbbf24]">{article.title}</span>
          </nav>

          <div className={`mt-6 grid gap-8 ${hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Ciclista"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{article.metaDescription}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Biomecánico de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>Actualizado: {article.updatedAt || article.publishedAt}</time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.cyclingSpecsBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.cyclingSpecsBadge.discipline && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Modalidad: <strong className="text-[#fbbf24]">{article.cyclingSpecsBadge.discipline}</strong>
                    </span>
                  )}
                  {article.cyclingSpecsBadge.sizingStandard && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Medida/Estándar: <strong className="text-[#34d399]">{article.cyclingSpecsBadge.sizingStandard}</strong>
                    </span>
                  )}
                  {article.cyclingSpecsBadge.compatibility && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Compatibilidad: <strong>{article.cyclingSpecsBadge.compatibility}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b111c] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </figure>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-[1fr_310px]">
        <article className="min-w-0">
          {/* Mandatory Affiliate Disclosure */}
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950">
            <strong>Transparencia:</strong> {SITE_DOMAIN} analiza geometrías, tallas reales y equipamiento de ciclismo. Si compras a través de nuestros enlaces hacia Amazon (España o USA/Latinoamérica), podemos recibir una pequeña comisión sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold underline">
              Aviso de afiliados
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box (50-60w Featured Snippet) */}
          <div className="rounded-2xl border-l-4 border-[#f59e0b] bg-white p-5 shadow-sm sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d97706]">
              {article.type === "transactional" ? "Veredicto Rápido y Puntos Clave" : "Respuesta Directa"}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-800">{article.directAnswer}</p>
            {article.cyclingSpecsBadge?.keyAlert && (
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-950">
                ⚡ Dato clave: {article.cyclingSpecsBadge.keyAlert}
              </p>
            )}
          </div>

          {/* Mobile TOC */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 lg:hidden"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice de la guía
              </p>
              <ol className="mt-2.5 space-y-1.5 text-sm">
                {tocItems.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[#059669] hover:underline">
                      {i + 1}. {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Top Comparison Table */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Tabla comparativa rápida de especificaciones
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Detailed Products Block */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-10 scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {article.transactionalSubtype === "single-product"
                  ? "Análisis del modelo protagonista y rivales directos en Amazon"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa cara a cara de los modelos enfrentados"
                  : "Análisis individual de los modelos seleccionados en Amazon"}
              </h2>

              {article.products.map((p, idx) => (
                <div key={p.name + idx} className="bike-card spot p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b111c] px-3 py-1 font-mono text-[11px] font-bold text-[#fbbf24]">
                      #{idx + 1} · {p.badge || p.bestFor}
                    </span>
                    {p.priceRange && (
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Rango orientativo: {p.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#059669]">
                    Ideal para: {p.bestFor}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.keySpecs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">{p.analysis}</p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-emerald-800">Puntos fuertes</p>
                      <ul className="mt-2 space-y-1.5 text-xs text-emerald-950 sm:text-sm">
                        {p.pros.map((pro) => (
                          <li key={pro} className="flex items-start gap-2">
                            <span className="font-bold text-emerald-600">+</span>
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-rose-800">A tener en cuenta</p>
                      <ul className="mt-2 space-y-1.5 text-xs text-rose-950 sm:text-sm">
                        {p.cons.map((con) => (
                          <li key={con} className="flex items-start gap-2">
                            <span className="font-bold text-rose-600">−</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AmazonButton
                      spec={{
                        queryES: p.queryES,
                        queryUS: p.queryUS,
                        asinES: p.asinES,
                        asinUS: p.asinUS,
                      }}
                      label={`Ver ${p.name.split("—")[0].trim()} en Amazon`}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial Sections (H2 / H3) */}
          <div className="mt-10 space-y-8">
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              const HeadingTag = sec.level === 3 ? "h3" : "h2";
              return (
                <section key={secId + idx} id={secId} className="scroll-mt-24">
                  <HeadingTag
                    className={
                      sec.level === 3
                        ? "font-display text-xl font-extrabold text-slate-900"
                        : "font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
                    }
                  >
                    {sec.heading}
                  </HeadingTag>

                  {(sec.paragraphs || []).map((para, pi) => (
                    <p key={pi} className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
                      <p className="font-mono text-xs font-bold uppercase text-emerald-800">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1 leading-relaxed">{sec.callout.text}</p>
                    </div>
                  )}

                  {sec.table && <DataTable table={sec.table} />}
                </section>
              );
            })}
          </div>

          {/* Mandatory Contextual Amazon Card(s) in Informational Articles */}
          {article.type === "informational" && (
            <section className="mt-10 rounded-3xl border border-amber-200 bg-amber-50/40 p-6">
              <span className="eyebrow">Equipamiento Real Recomendado en Amazon</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Productos relacionados con esta guía técnica
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {article.products && article.products.length > 0
                  ? article.products.slice(0, 2).map((p) => (
                      <AmazonProductCard
                        key={p.name}
                        compact
                        product={{
                          id: p.name,
                          badge: p.badge || "Recomendado en Amazon",
                          title: p.name,
                          subtitle: p.bestFor,
                          features: p.keySpecs.slice(0, 3),
                          cluster: article.cluster,
                          queryES: p.queryES,
                          queryUS: p.queryUS,
                          asinES: p.asinES,
                          asinUS: p.asinUS,
                          ctaLabel: "Ver oferta en Amazon",
                        }}
                      />
                    ))
                  : fallbackAmazon.slice(0, 2).map((item) => (
                      <AmazonProductCard key={item.id} compact product={item} />
                    ))}
              </div>
            </section>
          )}

          {/* Buyer's Guide for Transactional Articles */}
          {article.buyersGuide && (
            <section id="guia-de-compra" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <span className="eyebrow">Criterios de Compra</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-amber-400"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900">
                      <span className="mr-2 text-[#d97706]">+</span>
                      {f.question}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Methodology Box */}
          <aside className="mt-10 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-200">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
              Metodología Editorial y Biomecánica · {SITE_DOMAIN}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Cada guía de tallaje y comparativa de productos se contrasta con fichas oficiales de geometría (Stack, Reach, tubo de sillín), estándares de componentes (ISO/ETRTO, pares de apriete Nm) y disponibilidad verificada en Amazon España y Amazon USA/Latinoamérica. Editado bajo responsabilidad de {LEGAL_OWNER.name}.{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-[#fbbf24] underline">
                Conoce cómo evaluamos los productos
              </Link>
              .
            </p>
          </aside>
        </article>

        {/* Sticky Sidebar (Desktop TOC + Calculator CTA + Dynamic Published Related Links) */}
        <aside className="space-y-6">
          <div className="sticky top-20 space-y-6">
            {tocItems.length > 0 && (
              <nav
                aria-label="Tabla de contenidos escritorio"
                className="hidden rounded-2xl border border-slate-200 bg-white p-5 lg:block"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  En esta página
                </p>
                <ol className="mt-3 space-y-2 text-xs">
                  {tocItems.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-slate-700 hover:text-[#d97706]">
                        <span className="font-mono text-slate-400">{i + 1}.</span> {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl border border-slate-800 bg-[#0b111c] p-5 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Herramienta Gratuita
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold">
                ¿Dudas con tu talla de bici?
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Calcula tu cuadro en pulgadas/cm, altura de sillín y compara 14 tablas de fabricantes.
              </p>
              <Link href="/calculadora-talla/" className="btn btn-amber mt-4 w-full !py-2.5 text-xs">
                📐 Abrir Calculadora
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  Guías Relacionadas Activas
                </p>
                <ul className="mt-3 space-y-3">
                  {related.map((r) => (
                    <li key={r.slug} className="border-b border-slate-100 pb-2.5 last:border-none last:pb-0">
                      <Link
                        href={`/${r.slug}/`}
                        className="block font-display text-sm font-bold leading-snug text-slate-900 hover:text-[#d97706]"
                      >
                        {r.title}
                      </Link>
                      <span className="mt-1 block font-mono text-[10px] text-slate-400">
                        {r.type === "transactional" && r.transactionalSubtype
                          ? SUBTYPE_LABELS[r.transactionalSubtype]
                          : "Guía Técnica"}{" "}
                        · {r.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
