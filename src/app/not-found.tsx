import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#d97706]">Error 404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        No encontramos esta guía ciclista
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        La página que buscas no existe o fue movida. Puedes volver al inicio o calcular tu talla exacta en nuestra herramienta biomecánica.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-amber text-sm">
          Volver al inicio
        </Link>
        <Link href="/calculadora-talla/" className="rounded-full border border-slate-300 bg-white px-5 py-3 font-display text-sm font-bold text-slate-800 hover:border-[#f59e0b]">
          Abrir Calculadora de Talla
        </Link>
      </div>
    </section>
  );
}
