"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type EquipoBusqueda = {
  id: number;
  nombre: string;
  codigoFifa: string;
  grupo: string | null;
};

export function BuscadorEquipos({ equipos }: { equipos: EquipoBusqueda[] }) {
  const [consulta, setConsulta] = useState("");

  const resultados = useMemo(() => {
    const termino = consulta.trim().toLowerCase();
    if (!termino) return equipos;

    return equipos.filter((equipo) => {
      return (
        equipo.nombre.toLowerCase().includes(termino) ||
        equipo.codigoFifa.toLowerCase().includes(termino) ||
        (equipo.grupo ?? "").toLowerCase().includes(termino)
      );
    });
  }, [consulta, equipos]);

  return (
    <section className="panel-tarjeta p-5">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[var(--tinta-oscura)]">Buscar equipo</span>
        <input
          value={consulta}
          onChange={(event) => setConsulta(event.target.value)}
          placeholder="Ej: España, ARG, Grupo A"
          className="w-full rounded-xl border border-[var(--azul)]/25 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-[var(--azul)]/50"
        />
      </label>

      <p className="mt-3 text-xs text-[var(--tinta-suave)]">{resultados.length} resultado(s)</p>

      <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {resultados.length === 0 ? (
          <li className="rounded-lg border border-black/10 px-3 py-2 text-sm text-[var(--tinta-suave)]">
            No se encontraron equipos para esa busqueda.
          </li>
        ) : null}

        {resultados.map((equipo) => (
          <li key={equipo.id} className="rounded-lg border border-black/10 bg-white px-4 py-3 text-sm">
            <Link href={`/equipos/${equipo.id}`} className="font-bold text-[var(--tinta-oscura)] underline-offset-2 hover:underline">
              {equipo.nombre}
            </Link>
            <p className="mt-1 text-xs font-medium text-[var(--tinta-suave)]">
              {equipo.codigoFifa} {equipo.grupo ? `- ${equipo.grupo}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
