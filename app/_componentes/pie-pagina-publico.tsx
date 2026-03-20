import Link from "next/link";

export function PiePaginaPublico() {
  return (
    <footer className="mt-auto border-t border-black/10 bg-white/80 backdrop-blur">
      <div className="contenedor-ancho grid gap-6 py-8 md:grid-cols-4">
        <section>
          <p className="text-lg font-bold text-[var(--tinta-oscura)]">Mundial 2026</p>
          <p className="mt-2 text-sm text-[var(--tinta-suave)]">Cobertura de partidos, grupos y estadisticas del torneo.</p>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--tinta)]">Navegacion</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--tinta-suave)]">
            <li><Link href="/calendario" className="hover:text-[var(--tinta-oscura)]">Calendario</Link></li>
            <li><Link href="/grupos" className="hover:text-[var(--tinta-oscura)]">Grupos</Link></li>
            <li><Link href="/goleadores" className="hover:text-[var(--tinta-oscura)]">Goleadores</Link></li>
          </ul>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--tinta)]">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--tinta-suave)]">
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">Aviso legal</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">Privacidad</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">Cookies</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">Terminos de uso</Link></li>
          </ul>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--tinta)]">Redes</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--tinta-suave)]">
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">X / Twitter</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">Instagram</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">YouTube</Link></li>
            <li><Link href="#" className="hover:text-[var(--tinta-oscura)]">TikTok</Link></li>
          </ul>
        </section>
      </div>

      <div className="border-t border-black/10">
        <div className="contenedor-ancho flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-xs text-[var(--tinta-suave)]">© 2026 Mundial 2026. Todos los derechos reservados.</p>
          <Link
            href="/admin/partidos"
            className="rounded-full border border-[var(--azul)]/30 bg-[var(--azul-suave)] px-4 py-1.5 text-sm font-semibold text-[var(--tinta-oscura)]"
          >
            Ir a Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
