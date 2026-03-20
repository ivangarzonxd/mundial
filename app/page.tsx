import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative h-[100svh] overflow-hidden">
        <Image
          src="/mundial.webp"
          alt="Mundial 2026"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/55" />

        <div className="contenedor-ancho relative flex h-full items-end pb-28 md:pb-24">
          <div className="max-w-5xl">
            <p className="text-3xl font-black uppercase tracking-[0.14em] text-[#ffd082] [text-shadow:0_6px_20px_rgba(0,0,0,0.6)] md:text-5xl">Camino a la final</p>
            <h1 className="mt-4 text-5xl font-black leading-tight text-white [text-shadow:0_8px_28px_rgba(0,0,0,0.7)] md:text-7xl">
              Sigue el Mundial 2026 con calendario, tablas por grupo y ranking de goleadores.
            </h1>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-10">
          <div className="contenedor-ancho">
            <div className="inline-flex flex-wrap gap-3">
              <Link href="/calendario" className="rounded-full border border-white/45 bg-white/92 px-10 py-4 text-lg font-bold text-[var(--tinta-oscura)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)]">
                Ver calendario
              </Link>
              <Link href="/grupos" className="rounded-full border border-white/45 bg-white/92 px-10 py-4 text-lg font-bold text-[var(--tinta-oscura)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)]">
                Ver grupos
              </Link>
              <Link href="/goleadores" className="rounded-full border border-white/45 bg-white/92 px-10 py-4 text-lg font-bold text-[var(--tinta-oscura)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)]">
                Ver goleadores
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
