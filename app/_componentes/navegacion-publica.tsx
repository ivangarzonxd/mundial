import Link from "next/link";

const enlaces = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/calendario", etiqueta: "Calendario" },
  { href: "/grupos", etiqueta: "Grupos" },
  { href: "/equipos", etiqueta: "Equipos" },
  { href: "/goleadores", etiqueta: "Goleadores" },
  { href: "/admin/partidos", etiqueta: "Admin" },
];

export function NavegacionPublica() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-[var(--crema)]/95 backdrop-blur">
      <nav className="contenedor-ancho flex items-center justify-between py-3">
        <Link href="/" className="text-lg font-black tracking-wide text-[var(--tinta-oscura)]">
          Mundial 2026
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="rounded-full border border-[var(--azul)]/20 bg-white px-3 py-1 text-sm font-semibold text-[var(--tinta)] transition hover:-translate-y-px hover:bg-[var(--azul-suave)]"
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
