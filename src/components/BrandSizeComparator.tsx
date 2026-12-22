"use client";

import { useState } from "react";
import Link from "next/link";

interface BrandSizingSpec {
  id: string;
  name: string;
  origin: string;
  note: string;
  ranges: Array<{ size: string; minCm: number; maxCm: number; extra?: string }>;
}

const BRAND_TABLES: BrandSizingSpec[] = [
  {
    id: "orbea",
    name: "Orbea (Alma, Oiz, Orca, Terra)",
    origin: "España",
    note: "En carretera (Orca) talla por centímetros (47 a 60); en MTB (Alma/Oiz) usa S, M, L y XL con Reach moderno.",
    ranges: [
      { size: "S (49 cm)", minCm: 155, maxCm: 170 },
      { size: "M (53 cm)", minCm: 168, maxCm: 180 },
      { size: "L (55 cm)", minCm: 178, maxCm: 190 },
      { size: "XL (57-60 cm)", minCm: 188, maxCm: 205 },
    ],
  },
  {
    id: "trek",
    name: "Trek (Marlin, Procaliber, Domane, Madone)",
    origin: "EE. UU.",
    note: "Ventaja clave: Trek incorpora la talla intermedia M/L (18,5\" / 56 cm), ideal si mides entre 1,73 y 1,80 m.",
    ranges: [
      { size: "XS (47-50)", minCm: 145, maxCm: 158 },
      { size: "S (52)", minCm: 155, maxCm: 166 },
      { size: "M (54)", minCm: 165, maxCm: 175 },
      { size: "M/L (56)", minCm: 173, maxCm: 180, extra: "Talla puente exclusiva" },
      { size: "L (58)", minCm: 178, maxCm: 188 },
      { size: "XL (60-62)", minCm: 187, maxCm: 203 },
    ],
  },
  {
    id: "canyon",
    name: "Canyon (Ultimate, Endurace, Exceed, Grail)",
    origin: "Alemania",
    note: "Atención: Canyon talla aproximadamente UNA talla más grande que la media europea (una S de Canyon equivale a una M tradicional).",
    ranges: [
      { size: "2XS", minCm: 152, maxCm: 166 },
      { size: "XS", minCm: 165, maxCm: 172 },
      { size: "S", minCm: 171, maxCm: 178, extra: "Equivale a M estándar" },
      { size: "M", minCm: 177, maxCm: 184 },
      { size: "L", minCm: 183, maxCm: 190 },
      { size: "XL / 2XL", minCm: 189, maxCm: 206 },
    ],
  },
  {
    id: "specialized",
    name: "Specialized (Tarmac, Roubaix, Chisel, Epic)",
    origin: "EE. UU.",
    note: "En MTB moderno utiliza S-Sizing (S1 a S6) basado en Reach y estilo de conducción; en carretera mantiene tallas 49 a 61 cm.",
    ranges: [
      { size: "S1 / 49", minCm: 150, maxCm: 163 },
      { size: "S2 / 52", minCm: 162, maxCm: 173 },
      { size: "S3 / 54", minCm: 170, maxCm: 179 },
      { size: "S4 / 56", minCm: 175, maxCm: 186 },
      { size: "S5 / 58", minCm: 183, maxCm: 193 },
      { size: "S6 / 61", minCm: 190, maxCm: 205 },
    ],
  },
  {
    id: "giant",
    name: "Giant & Liv (TCR, Defy, Talon, Revolt)",
    origin: "Taiwán",
    note: "Geometría Compact Road con marcado sloping. Liv ofrece geometría específica femenina desde 1,45 m.",
    ranges: [
      { size: "XS", minCm: 155, maxCm: 165 },
      { size: "S", minCm: 164, maxCm: 174 },
      { size: "M", minCm: 171, maxCm: 181 },
      { size: "M/L", minCm: 177, maxCm: 187, extra: "Muy buscada en 1,80 m" },
      { size: "L", minCm: 183, maxCm: 193 },
      { size: "XL", minCm: 190, maxCm: 204 },
    ],
  },
  {
    id: "decathlon",
    name: "Decathlon (Rockrider, Van Rysel, Triban)",
    origin: "Francia",
    note: "Tallaje muy intuitivo y consistente por tramos de 10 cm, ideal para elegir talla sin error en primera bicicleta.",
    ranges: [
      { size: "XS", minCm: 150, maxCm: 164 },
      { size: "S", minCm: 160, maxCm: 172 },
      { size: "M", minCm: 168, maxCm: 178 },
      { size: "L", minCm: 176, maxCm: 186 },
      { size: "XL", minCm: 185, maxCm: 202 },
    ],
  },
  {
    id: "scott",
    name: "Scott (Scale, Spark, Addict, Speedster)",
    origin: "Suiza",
    note: "Equivalencia directa entre letra y centímetros en carretera (XS=49, S=52, M=54, L=56, XL=58, XXL=61).",
    ranges: [
      { size: "XS (49)", minCm: 155, maxCm: 166 },
      { size: "S (52)", minCm: 164, maxCm: 174 },
      { size: "M (54)", minCm: 171, maxCm: 180 },
      { size: "L (56)", minCm: 178, maxCm: 187 },
      { size: "XL (58)", minCm: 185, maxCm: 195 },
      { size: "XXL (61)", minCm: 193, maxCm: 205 },
    ],
  },
  {
    id: "cannondale",
    name: "Cannondale (SuperSix, Synapse, Scalpel, Trail)",
    origin: "EE. UU.",
    note: "Cuadros de carretera ligeramente largos de tubo horizontal; ante duda entre dos tallas suele funcionar mejor la menor.",
    ranges: [
      { size: "48 / XS", minCm: 155, maxCm: 165 },
      { size: "51 / S", minCm: 164, maxCm: 174 },
      { size: "54 / M", minCm: 172, maxCm: 181 },
      { size: "56 / L", minCm: 179, maxCm: 187 },
      { size: "58-61 / XL", minCm: 186, maxCm: 203 },
    ],
  },
  {
    id: "merida",
    name: "Merida (Scultura, Reacto, Big.Nine, Silex)",
    origin: "Taiwán / Alemania",
    note: "En carretera la talla S/M (52) cubre de 1,70 a 1,78 m; sus cuadros Aero Reacto tienen posición más agresiva.",
    ranges: [
      { size: "XS (47)", minCm: 155, maxCm: 168 },
      { size: "S (50)", minCm: 165, maxCm: 174 },
      { size: "S/M - M (52-54)", minCm: 172, maxCm: 182 },
      { size: "L (56)", minCm: 180, maxCm: 190 },
      { size: "XL (59)", minCm: 188, maxCm: 203 },
    ],
  },
  {
    id: "bh",
    name: "BH Bikes (RS1, Ultralight, Lynx, Expert)",
    origin: "España",
    note: "Tallaje compacto con SM (equivalente a 51-53) y MD (equivalente a 54-55) muy cómodo en puertos largos.",
    ranges: [
      { size: "XS", minCm: 152, maxCm: 165 },
      { size: "SM", minCm: 163, maxCm: 174 },
      { size: "MD", minCm: 172, maxCm: 182 },
      { size: "LA", minCm: 180, maxCm: 190 },
      { size: "XL", minCm: 188, maxCm: 202 },
    ],
  },
  {
    id: "cube",
    name: "Cube (Agree, Attain, Reaction, Aim)",
    origin: "Alemania",
    note: "Talla ligeramente más corto que Canyon; muchos ciclistas de 1,78 m prefieren 56 en carretera o L en MTB.",
    ranges: [
      { size: "50 / XS-S", minCm: 158, maxCm: 168 },
      { size: "53 / S-M", minCm: 167, maxCm: 175 },
      { size: "56 / M-L", minCm: 174, maxCm: 183 },
      { size: "58 / L", minCm: 181, maxCm: 189 },
      { size: "60-62 / XL", minCm: 188, maxCm: 203 },
    ],
  },
  {
    id: "bianchi",
    name: "Bianchi (Oltre, Sprint, Infinito, Methanol)",
    origin: "Italia",
    note: "Tallas numéricas muy precisas (47, 50, 53, 55, 57, 59, 61) con estética clásica italiana.",
    ranges: [
      { size: "47-50", minCm: 155, maxCm: 168 },
      { size: "53", minCm: 167, maxCm: 175 },
      { size: "55", minCm: 174, maxCm: 181 },
      { size: "57", minCm: 180, maxCm: 188 },
      { size: "59-61", minCm: 187, maxCm: 202 },
    ],
  },
  {
    id: "moma",
    name: "Moma Bikes (GTT 29, Equinox, E-MTB, E-26.2)",
    origin: "España (Amazon)",
    note: "En Amazon suele agrupar tallas en M/L (1,65–1,80 m) y L/XL (1,80–1,95 m) para facilitar la compra online.",
    ranges: [
      { size: "S/M", minCm: 155, maxCm: 168 },
      { size: "M/L", minCm: 166, maxCm: 181 },
      { size: "L/XL", minCm: 180, maxCm: 196 },
    ],
  },
  {
    id: "schwinn",
    name: "Schwinn (Discover, Phocus, Bonafide, Mendocino)",
    origin: "EE. UU. (Amazon)",
    note: "Muchos modelos urbanos y MTB en Amazon.com vienen en cuadro de 17\"–18\" (talla media universal 1,63–1,85 m).",
    ranges: [
      { size: "S (15\"-16\")", minCm: 152, maxCm: 166 },
      { size: "M (17\"-18\")", minCm: 164, maxCm: 182 },
      { size: "L (19\"-20\")", minCm: 180, maxCm: 195 },
    ],
  },
];

export default function BrandSizeComparator({
  heightCm = 175,
}: {
  heightCm?: number;
}) {
  const [selectedHeight, setSelectedHeight] = useState<number>(heightCm);
  const [selectedBrandId, setSelectedBrandId] = useState<string>("orbea");

  const activeHeight = heightCm !== 175 ? heightCm : selectedHeight;
  const activeBrand = BRAND_TABLES.find((b) => b.id === selectedBrandId) || BRAND_TABLES[0];
  const matched = activeBrand.ranges.filter(
    (r) => activeHeight >= r.minCm && activeHeight <= r.maxCm
  );

  return (
    <section id="tablas-fabricantes" className="border-y border-slate-200 bg-white py-14">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Equivalencias por Marca</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Tablas de Medidas de los 14 Principales Fabricantes
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Una talla &quot;M&quot; en Canyon no mide lo mismo que una &quot;M&quot; en Orbea, Trek o Cube. Selecciona el fabricante y tu estatura para ver la talla oficial equivalente al instante.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            <label htmlFor="brand-height" className="font-mono text-xs font-bold text-slate-600">
              Tu estatura:
            </label>
            <input
              id="brand-height"
              type="number"
              min={145}
              max={205}
              value={activeHeight}
              onChange={(e) => setSelectedHeight(Math.min(205, Math.max(145, Number(e.target.value) || 175)))}
              className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-sm font-extrabold text-slate-900"
            />
            <span className="font-mono text-xs text-slate-500">cm</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {BRAND_TABLES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBrandId(b.id)}
              className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-bold transition-all ${
                b.id === selectedBrandId
                  ? "border-[#f59e0b] bg-[#0b111c] text-[#fbbf24] shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300"
              }`}
            >
              {b.name.split(" (")[0]}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase text-emerald-700">
                {activeBrand.origin}
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-950">
                Estatura: {activeHeight} cm
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
              {activeBrand.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeBrand.note}</p>

            <div className="mt-5 rounded-2xl bg-[#0b111c] p-4 text-white">
              <p className="font-mono text-[11px] uppercase text-slate-400">
                Tu talla oficial en {activeBrand.name.split(" (")[0]}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#fbbf24]">
                {matched.length > 0
                  ? matched.map((m) => m.size).join("  ó  ")
                  : activeHeight < activeBrand.ranges[0].minCm
                  ? activeBrand.ranges[0].size
                  : activeBrand.ranges[activeBrand.ranges.length - 1].size}
              </p>
              {matched.length > 1 && (
                <p className="mt-1 text-xs text-emerald-300">
                  Solapamiento entre dos tallas: decide con tu entrepierna y preferencia postural en la calculadora superior.
                </p>
              )}
            </div>

            <div className="mt-4">
              <Link
                href="/tallas-geometria-fabricantes/"
                className="font-mono text-xs font-bold text-[#059669] hover:underline"
              >
                Ver todas las guías detalladas de tallas por fabricante →
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b111c] font-mono text-xs uppercase text-[#fbbf24]">
                <tr>
                  <th className="px-4 py-3">Talla Oficial</th>
                  <th className="px-4 py-3">Rango de Estatura</th>
                  <th className="px-4 py-3">Estado para {activeHeight} cm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeBrand.ranges.map((r) => {
                  const hit = activeHeight >= r.minCm && activeHeight <= r.maxCm;
                  return (
                    <tr key={r.size} className={hit ? "bg-amber-50/80 font-semibold" : "bg-white"}>
                      <td className="px-4 py-3 font-display font-bold text-slate-900">
                        {r.size}
                        {r.extra && (
                          <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-normal text-slate-600">
                            {r.extra}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-700">
                        {r.minCm} cm – {r.maxCm} cm
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {hit ? (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-900">
                            ✓ Tu talla
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
