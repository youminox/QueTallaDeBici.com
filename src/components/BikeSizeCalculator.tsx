"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { FOCUS_CALCULATOR_EVENT, openChat } from "@/lib/chat-constants";

export type BikeDiscipline =
  | "mtb"
  | "carretera"
  | "gravel"
  | "urbana"
  | "ebike"
  | "plegable"
  | "infantil";

type RidingPosture = "confort" | "deportiva";

const DISCIPLINES: Array<{ id: BikeDiscipline; label: string; icon: string; desc: string }> = [
  { id: "mtb", label: "MTB 29\" / 27.5\"", icon: "⛰️", desc: "Montaña, XC y Trail" },
  { id: "carretera", label: "Carretera", icon: "🏁", desc: "Ruta, Gran Fondo y Aero" },
  { id: "gravel", label: "Gravel", icon: "🌾", desc: "Pistas y aventura" },
  { id: "urbana", label: "Urbana / Paseo", icon: "🏙️", desc: "Híbrida y ciudad" },
  { id: "ebike", label: "Eléctrica E-Bike", icon: "⚡", desc: "Asistencia al pedaleo" },
  { id: "plegable", label: "Plegable", icon: "🚲", desc: "16\" y 20\" compacta" },
  { id: "infantil", label: "Infantil", icon: "🧒", desc: "Ruedas 12\" a 24\"" },
];

function computeSizing(
  discipline: BikeDiscipline,
  heightCm: number,
  inseamCm: number,
  posture: RidingPosture
) {
  const saddleHeightCm = +(inseamCm * 0.885).toFixed(1);
  const crankLengthMm =
    inseamCm < 72 ? 165 : inseamCm < 80 ? 170 : inseamCm < 86 ? 172.5 : 175;

  if (discipline === "infantil") {
    let wheel = "12\"";
    let ageRange = "2 a 4 años";
    if (heightCm >= 135) {
      wheel = "24\"";
      ageRange = "8 a 11 años";
    } else if (heightCm >= 120) {
      wheel = "20\"";
      ageRange = "6 a 9 años";
    } else if (heightCm >= 110) {
      wheel = "18\"";
      ageRange = "5 a 7 años";
    } else if (heightCm >= 100) {
      wheel = "16\"";
      ageRange = "4 a 6 años";
    } else if (heightCm >= 92) {
      wheel = "14\"";
      ageRange = "3 a 5 años";
    }
    return {
      primarySize: `Rueda ${wheel}`,
      secondarySize: `Edad orientativa: ${ageRange}`,
      letterSize: wheel,
      wheelSize: wheel,
      saddleHeightCm: +(inseamCm * 0.86).toFixed(1),
      stackMm: "Geometría baja infantil",
      reachMm: "Alcance corto adaptado",
      crankLengthMm: heightCm < 115 ? 102 : heightCm < 130 ? 127 : 152,
      betweenSizes: false,
      betweenNote:
        "En bicicletas infantiles prioriza siempre que el niño apoye las punteras de ambos pies en el suelo sentado en el sillín. Nunca compres una rueda mayor pensando en que 'ya crecerá'.",
    };
  }

  if (discipline === "plegable") {
    const fitsStandard = heightCm >= 145 && heightCm <= 193;
    return {
      primarySize: "Talla Única Ajustable (Rueda 20\" / 16\")",
      secondarySize: fitsStandard
        ? "Apta con tija estándar (hasta 1,93 m)"
        : "Requiere tija telescópica extendida (>1,93 m)",
      letterSize: "Única",
      wheelSize: heightCm < 168 ? "16\" o 20\"" : "20\" recomendada",
      saddleHeightCm,
      stackMm: "Manillar telescópico regulable",
      reachMm: "400–430 mm ajustables",
      crankLengthMm: 170,
      betweenSizes: heightCm > 188,
      betweenNote:
        heightCm > 188
          ? "Con más de 1,88 m verifica que la tija telescópica tenga al menos 580 mm de longitud útil (ej. Dahon o Brompton tija extendida) y límite de carga >= 105 kg."
          : "Las plegables usan cuadro de talla única: el ajuste real depende de la altura máxima de la tija de sillín y del manillar telescópico.",
    };
  }

  // Adult frame calculations
  const roadCmRaw = inseamCm * 0.665;
  const mtbInchRaw = inseamCm * 0.21;
  const urbanCmRaw = inseamCm * 0.63;

  const isRoadLike = discipline === "carretera" || discipline === "gravel";
  const isMtbLike = discipline === "mtb";

  // Letter size from combined height & inseam
  const effectiveHeight = (heightCm + inseamCm / 0.465) / 2;
  let letter = "M";
  if (effectiveHeight < 158) letter = "XS";
  else if (effectiveHeight < 168) letter = "S";
  else if (effectiveHeight < 177) letter = "M";
  else if (effectiveHeight < 182) letter = posture === "confort" ? "M / L" : "M";
  else if (effectiveHeight < 188) letter = "L";
  else if (effectiveHeight < 195) letter = "XL";
  else letter = "XXL";

  const roundedRoadCm = Math.round(roadCmRaw / 2) * 2;
  const clampedRoadCm = Math.min(62, Math.max(46, roundedRoadCm));
  const roundedMtbInch = +(Math.round(mtbInchRaw * 2) / 2).toFixed(1);
  const clampedMtbInch = Math.min(22.5, Math.max(14, roundedMtbInch));
  const clampedUrbanCm = Math.min(60, Math.max(44, Math.round(urbanCmRaw)));

  const stackBase = Math.round(inseamCm * (posture === "confort" ? 7.15 : 6.85));
  const reachBase = Math.round(
    isMtbLike
      ? 395 + (effectiveHeight - 165) * 2.4
      : 365 + (effectiveHeight - 165) * 1.35 + (posture === "deportiva" ? 6 : -5)
  );

  const primarySize = isMtbLike
    ? `${clampedMtbInch}\" (${letter})`
    : isRoadLike
    ? `Talla ${clampedRoadCm} cm (${letter})`
    : `Talla ${clampedUrbanCm} cm (${letter})`;

  const secondarySize = isMtbLike
    ? `Tubo sillín ~${Math.round(clampedMtbInch * 2.54)} cm`
    : isRoadLike
    ? `Equiv. aprox. ${clampedMtbInch}\" MTB`
    : `Equiv. ${clampedMtbInch}\" en cuadro sloping`;

  const wheelSize = isMtbLike
    ? heightCm < 162
      ? "27,5\" o 29\" S"
      : "29 pulgadas"
    : discipline === "carretera"
    ? "700c (28–30 mm)"
    : discipline === "gravel"
    ? "700c (40–45 mm) o 650b"
    : "700c / 28\" o 27,5\"";

  const modDist = Math.abs(roadCmRaw - Math.round(roadCmRaw / 2) * 2);
  const betweenSizes = modDist > 0.55 || letter === "M / L";

  const betweenNote = betweenSizes
    ? posture === "deportiva"
      ? "Estás justo entre dos tallas. En postura deportiva elige la talla INFERIOR para mayor agilidad y menor peso, y compensa si hace falta con una potencia 10–20 mm más larga."
      : "Estás justo entre dos tallas. En postura Gran Fondo/Confort elige la talla SUPERIOR para ir más erguido (mayor Stack) y acorta la potencia 10–20 mm si notas el manillar lejano."
    : "Tu estatura y entrepierna encajan de lleno en el centro de esta talla. Solo tendrás que afinar la altura del sillín y la inclinación del manillar.";

  return {
    primarySize,
    secondarySize,
    letterSize: letter,
    wheelSize,
    saddleHeightCm,
    stackMm: `~${stackBase} mm`,
    reachMm: `~${Math.max(355, Math.min(505, reachBase))} mm`,
    crankLengthMm,
    betweenSizes,
    betweenNote,
  };
}

export default function BikeSizeCalculator({
  onMetricsChange,
}: {
  onMetricsChange?: (heightCm: number, inseamCm: number, discipline: BikeDiscipline) => void;
}) {
  const [discipline, setDiscipline] = useState<BikeDiscipline>("mtb");
  const [heightCm, setHeightCm] = useState<number>(175);
  const [autoInseam, setAutoInseam] = useState<boolean>(false);
  const [inseamCm, setInseamCm] = useState<number>(81);
  const [posture, setPosture] = useState<RidingPosture>("confort");

  const effectiveInseam = autoInseam ? Math.round(heightCm * 0.465) : inseamCm;

  useEffect(() => {
    onMetricsChange?.(heightCm, effectiveInseam, discipline);
  }, [heightCm, effectiveInseam, discipline, onMetricsChange]);

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const custom = ev as CustomEvent<{ discipline?: string }>;
      const d = custom?.detail?.discipline as BikeDiscipline | undefined;
      if (d && DISCIPLINES.some((x) => x.id === d)) {
        setDiscipline(d);
      }
    };
    window.addEventListener(FOCUS_CALCULATOR_EVENT, onFocus);
    return () => window.removeEventListener(FOCUS_CALCULATOR_EVENT, onFocus);
  }, []);

  const handleDisciplineChange = (next: BikeDiscipline) => {
    setDiscipline(next);
    if (next === "infantil" && heightCm > 145) {
      setHeightCm(122);
      setInseamCm(55);
    } else if (next !== "infantil" && heightCm < 145) {
      setHeightCm(175);
      setInseamCm(81);
    }
  };

  const result = useMemo(
    () => computeSizing(discipline, heightCm, effectiveInseam, posture),
    [discipline, heightCm, effectiveInseam, posture]
  );

  return (
    <section id="calculadora" className="wrap scroll-mt-24 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="eyebrow">Herramienta Biomecánica Gratuita</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Calculadora Orientativa de Talla de Bicicleta
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Introduce tu estatura, tu longitud de entrepierna y la modalidad para obtener tu cuadro recomendado en pulgadas, centímetros, altura exacta del sillín (fórmula LeMond 0,885) y cotas orientativas de Stack y Reach.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="bike-card p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Selecciona tu modalidad de ciclismo
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {DISCIPLINES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleDisciplineChange(d.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                      discipline === d.id
                        ? "border-[#f59e0b] bg-[#0b111c] text-white shadow-md"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300"
                    }`}
                  >
                    <div className="text-base">{d.icon}</div>
                    <div className="mt-1 font-display text-xs font-extrabold leading-tight">
                      {d.label}
                    </div>
                    <div
                      className={`text-[10px] ${
                        discipline === d.id ? "text-amber-300" : "text-slate-400"
                      }`}
                    >
                      {d.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="height-range" className="font-mono text-xs font-bold uppercase text-slate-600">
                    2. Estatura (cm)
                  </label>
                  <span className="rounded-lg bg-[#0b111c] px-2.5 py-1 font-mono text-sm font-extrabold text-[#fbbf24]">
                    {heightCm} cm
                  </span>
                </div>
                <input
                  id="height-range"
                  type="range"
                  min={discipline === "infantil" ? 85 : 145}
                  max={discipline === "infantil" ? 150 : 205}
                  value={heightCm}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setHeightCm(v);
                    if (autoInseam) setInseamCm(Math.round(v * 0.465));
                  }}
                  className="mt-3 w-full accent-[#f59e0b]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>{discipline === "infantil" ? "85 cm" : "145 cm"}</span>
                  <span>{discipline === "infantil" ? "150 cm" : "205 cm"}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="inseam-range" className="font-mono text-xs font-bold uppercase text-slate-600">
                    3. Entrepierna (cm)
                  </label>
                  <span className="rounded-lg bg-emerald-950 px-2.5 py-1 font-mono text-sm font-extrabold text-[#34d399]">
                    {effectiveInseam} cm
                  </span>
                </div>
                <input
                  id="inseam-range"
                  type="range"
                  min={discipline === "infantil" ? 36 : 64}
                  max={discipline === "infantil" ? 72 : 102}
                  disabled={autoInseam}
                  value={effectiveInseam}
                  onChange={(e) => setInseamCm(Number(e.target.value))}
                  className="mt-3 w-full accent-[#10b981] disabled:opacity-40"
                />
                <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={autoInseam}
                    onChange={(e) => setAutoInseam(e.target.checked)}
                    className="rounded accent-[#10b981]"
                  />
                  Aún no la he medido (estimar automáticamente × 0,465)
                </label>
              </div>
            </div>

            {discipline !== "infantil" && discipline !== "plegable" && (
              <div className="mt-6">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  4. Preferencia postural (desempate si estás entre dos tallas)
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPosture("confort")}
                    className={`rounded-xl border p-3 text-left text-xs transition-all ${
                      posture === "confort"
                        ? "border-emerald-500 bg-emerald-50 font-bold text-emerald-950"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    🌿 Confort / Gran Fondo
                    <span className="mt-0.5 block font-normal text-[11px] text-slate-500">
                      Espalda más relajada, rutas largas
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosture("deportiva")}
                    className={`rounded-xl border p-3 text-left text-xs transition-all ${
                      posture === "deportiva"
                        ? "border-amber-500 bg-amber-50 font-bold text-amber-950"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    ⚡ Deportiva / Racing
                    <span className="mt-0.5 block font-normal text-[11px] text-slate-500">
                      Mayor agilidad y postura aerodinámica
                    </span>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <strong className="text-slate-900">Cómo medir la entrepierna en 30 segundos:</strong> Descalzo y con la espalda pegada a una pared, sujeta un libro rígido bien nivelado entre las piernas presionando suavemente hacia arriba (como si fuera un sillín) y mide con un metro desde el borde superior del libro hasta el suelo.
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-[#0b111c] p-6 text-white shadow-2xl sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Resultado Biomecánico
                </span>
                {result.betweenSizes && (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#fbbf24]">
                    Entre dos tallas
                  </span>
                )}
              </div>

              <div className="mt-4 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-transparent p-5">
                <p className="font-mono text-xs text-amber-300">Talla recomendada del cuadro</p>
                <p className="mt-1 font-display text-4xl font-extrabold text-white">
                  {result.primarySize}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-300">{result.secondarySize}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <span className="text-[10px] text-slate-400">Altura Sillín (0,885×)</span>
                  <p className="mt-0.5 text-base font-extrabold text-[#34d399]">
                    {result.saddleHeightCm} cm
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <span className="text-[10px] text-slate-400">Rueda Recomendada</span>
                  <p className="mt-0.5 text-sm font-extrabold text-white">{result.wheelSize}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <span className="text-[10px] text-slate-400">Stack / Reach Orient.</span>
                  <p className="mt-0.5 text-xs font-bold text-amber-300">
                    {result.stackMm} · {result.reachMm}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <span className="text-[10px] text-slate-400">Biela Orientativa</span>
                  <p className="mt-0.5 text-base font-extrabold text-sky-300">
                    {result.crankLengthMm} mm
                  </p>
                </div>
              </div>

              <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-300">
                {result.betweenNote}
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Ajusta tu bici al milímetro (Amazon)
              </p>
              <AmazonButton
                compact
                label="Ver llave dinamométrica 2-20 Nm"
                spec={{
                  queryES: "Pro Bike Tool llave dinamometrica bicicleta 2-20 Nm",
                  queryUS: "PRO BIKE TOOL 1/4 inch click torque wrench set bike",
                }}
              />
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Mido ${heightCm} cm y ${effectiveInseam} cm de entrepierna para modalidad ${discipline}. Mi cálculo salió ${result.primarySize}. ¿Qué modelos o ajustes me recomiendas?`
                  )
                }
                className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:border-[#fbbf24]"
              >
                💬 Consultar mi resultado con el Asesor IA
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
