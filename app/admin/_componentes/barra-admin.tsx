"use client";

import { signOut } from "next-auth/react";

export function BarraAdmin() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/10 bg-[var(--crema)]/95 backdrop-blur">
      <div className="contenedor-ancho flex items-center justify-between py-3">
        <p className="text-sm font-bold text-[var(--tinta-oscura)]">Panel admin</p>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="rounded-lg border border-[var(--azul)]/25 bg-white px-3 py-1.5 text-sm font-semibold text-[var(--tinta-oscura)] hover:bg-[var(--azul-suave)]"
        >
          Cerrar sesion
        </button>
      </div>
    </header>
  );
}
