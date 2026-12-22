"use client";

import Link from "next/link";
import { openChat } from "@/lib/chat-constants";

export default function CyclingHero({ publishedCount }: { publishedCount: number }) {
  return (
    <section className="cycling-stage py-14 sm:py-20 lg:py-24">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Calculadora Biomecánica + Tablas de 14 Fabricantes
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Encuentra tu{" "}
              <span className="bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#34d399] bg-clip-text text-transparent">
                talla exacta de bicicleta
              </span>{" "}
              y el equipamiento ideal
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Calcula al instante tu cuadro en pulgadas, centímetros y talla letra según tu estatura, entrepierna y modalidad (MTB, carretera, gravel, urbana, eléctrica, plegable o infantil), cruza el resultado con las geometrías de los principales fabricantes y compara bicicletas y accesorios reales en Amazon.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#calculadora" data-magnetic className="btn btn-amber shine text-sm sm:text-base">
                📐 Calcular mi talla ahora
              </a>
              <Link href="#comparativas-destacadas" className="btn btn-glass text-sm sm:text-base">
                🏆 Ver comparativas top
              </Link>
              <button
                type="button"
                onClick={() => openChat("Hola, mido 1,75 m y 80 cm de entrepierna. ¿Qué talla de bici necesito?")}
                className="btn btn-glass text-sm"
              >
                💬 Preguntar al Chat IA
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
                <p className="font-mono text-lg font-extrabold text-[#fbbf24]">0.885×</p>
                <p className="text-[11px] text-slate-300">Altura exacta de sillín</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
                <p className="font-mono text-lg font-extrabold text-[#34d399]">14 Marcas</p>
                <p className="text-[11px] text-slate-300">Tablas reales comparadas</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
                <p className="font-mono text-lg font-extrabold text-white">{publishedCount}+</p>
                <p className="text-[11px] text-slate-300">Guías activas hoy</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
                <p className="font-mono text-lg font-extrabold text-sky-300">ES · LATAM</p>
                <p className="text-[11px] text-slate-300">Amazon.es y Amazon.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#111827]/90 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Ficha Rápida de Referencia
                </span>
                <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#fbbf24]">
                  Fórmulas Reales
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <span className="text-slate-300">MTB 29&quot; / 27.5&quot;</span>
                  <span className="font-bold text-[#fbbf24]">Entrepierna × 0,21&quot;</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <span className="text-slate-300">Carretera &amp; Gravel</span>
                  <span className="font-bold text-[#34d399]">Entrepierna × 0,665 cm</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <span className="text-slate-300">Urbana / E-Bike</span>
                  <span className="font-bold text-sky-300">Entrepierna × 0,63 cm</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <span className="text-slate-300">Altura Sillín (LeMond)</span>
                  <span className="font-bold text-white">Entrepierna × 0,885 cm</span>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-100">
                <strong className="text-emerald-300">Consejo biomecánico:</strong> Dos personas de 1,75 m pueden necesitar tallas distintas si su entrepierna difiere en 4 cm. Usa siempre tu medida de entrepierna para evitar dolores lumbares o de rodilla.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
