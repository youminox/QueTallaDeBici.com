"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * Efectos globales 60fps inspirados en prunex1.com:
 * - [data-reveal] con IntersectionObserver GPU-acelerado
 * - Spotlight radial .spot siguiendo puntero
 * - Botones magnéticos [data-magnetic]
 * - Barra rápida fija móvil tras 650px de scroll
 */
export default function ClientEffects() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    const scan = () => {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spot = target?.closest?.(".spot") as HTMLElement | null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!fine) return;
      const m = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (magnet && magnet !== m) {
        magnet.style.transform = "";
        magnet = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate3d(${x * 0.18}px, ${y * 0.26}px, 0)`;
        magnet = m;
      }
    };

    const onLeave = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onScroll = () => setShowSticky(window.scrollY > 680);
    onScroll();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-500 md:hidden ${
        showSticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
      aria-hidden={!showSticky}
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-[#0b111c]/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-xl">
        <div className="leading-tight">
          <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">Calculadora Biomecánica</p>
          <p className="font-display text-sm font-extrabold">¿Qué talla de bici necesitas?</p>
        </div>
        <Link href="/calculadora-talla/" className="btn btn-amber shine !px-4 !py-2 text-xs">
          Calcular talla
        </Link>
      </div>
    </div>
  );
}
