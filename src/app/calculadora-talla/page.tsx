import type { Metadata } from "next";
import Link from "next/link";
import CalculatorWorkspace from "@/components/CalculatorWorkspace";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Talla de Bicicleta y Tablas de Fabricantes`,
  description:
    "Calcula tu talla de bicicleta en pulgadas y centímetros según tu altura, entrepierna y modalidad (MTB, carretera, gravel, urbana, e-bike, plegable e infantil) y compara 14 marcas.",
  alternates: {
    canonical: `${SITE_URL}/calculadora-talla/`,
  },
  robots: { index: true, follow: true },
};

export default function CalculadoraTallaPage() {
  const published = getPublishedArticleIndex().slice(0, 12);

  return (
    <div>
      <header className="cycling-stage py-12">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#fbbf24]">Calculadora de Talla</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadora de Talla de Bicicleta y Tablas por Marca
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Introduce tu estatura y longitud de entrepierna para conocer tu cuadro ideal, altura exacta del sillín y equivalencias en los 14 fabricantes más buscados en {SITE_DOMAIN}.
          </p>
        </div>
      </header>

      <CalculatorWorkspace />

      <section className="wrap py-12">
        <h2 className="font-display text-2xl font-extrabold text-slate-900">
          Guías activas recomendadas para completar tu elección
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {published.map((art) => (
            <Link key={art.slug} href={`/${art.slug}/`} className="bike-card p-5">
              <p className="font-mono text-[10px] font-bold uppercase text-[#059669]">{art.readTime}</p>
              <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 hover:text-[#d97706]">
                {art.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2">{art.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
