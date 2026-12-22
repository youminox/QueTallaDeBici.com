"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b111c] text-base text-[#f59e0b] shadow-sm">
            🚲
          </span>
          <span className="tracking-tight">
            QueTallaDe<span className="text-[#d97706]">Bici</span>
            <span className="font-mono text-xs font-semibold text-slate-400">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-700 lg:flex" aria-label="Navegación principal">
          <Link href="/calculadora-talla/" className="text-slate-900 hover:text-[#d97706]">
            Calculadora de Talla
          </Link>
          <Link href="/tallas-geometria-fabricantes/" className="hover:text-[#d97706]">
            Tablas de Marcas
          </Link>
          <Link href="/sillines-potencias-biomecanica/" className="hover:text-[#d97706]">
            Biomecánica
          </Link>
          <Link href="/ciclocomputadores-gps-sensores/" className="hover:text-[#d97706]">
            GPS y Radares
          </Link>
          <Link href="/rodillos-entrenamiento-indoor/" className="hover:text-[#d97706]">
            Rodillos
          </Link>
          <Link href="/guias/" className="hover:text-[#d97706]">
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/calculadora-talla/"
            data-magnetic
            className="hidden rounded-full bg-[#0b111c] px-4 py-2 font-display text-xs font-extrabold text-[#fbbf24] shadow-sm transition-colors hover:bg-slate-800 sm:inline-flex"
          >
            📐 Calcular mi talla
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Navegación · {SITE_DOMAIN}
          </p>
          <div className="mt-3 grid gap-2 text-sm font-semibold">
            <Link
              href="/calculadora-talla/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-amber-50 px-3 py-2 text-amber-950"
            >
              📐 Calculadora de Talla y Tablas por Marca
            </Link>
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-800 hover:bg-slate-50"
            >
              📚 Catálogo completo de guías
            </Link>
            <div className="mt-2 grid grid-cols-1 gap-1 border-t border-slate-100 pt-2">
              {CLUSTERS.map((c) => (
                <Link
                  key={c.id}
                  href={`/${c.id}/`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  {c.icon} {c.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
