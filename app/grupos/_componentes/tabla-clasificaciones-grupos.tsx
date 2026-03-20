"use client";

import { useEffect, useMemo, useState } from "react";

type FilaClasificacion = {
  posicion: number;
  equipoId: number;
  nombre: string;
  puntos: number;
  jugados: number;
  ganados: number;
  empatados: number;
  perdidos: number;
  golesFavor: number;
  golesContra: number;
  diferenciaGoles: number;
  fairPlay: number;
  rankingFifa: number | null;
};

type ClasificacionGrupo = {
  grupo: { id: number; nombre: string };
  clasificacion: FilaClasificacion[];
};

type EstadoCarga = "cargando" | "listo" | "error";

export function TablaClasificacionesGrupos() {
  const [estado, setEstado] = useState<EstadoCarga>("cargando");
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [tablas, setTablas] = useState<ClasificacionGrupo[]>([]);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      try {
        setEstado("cargando");
        setMensajeError(null);

        const respuestaGrupos = await fetch("/api/grupos", { cache: "no-store" });
        if (!respuestaGrupos.ok) {
          throw new Error("No se pudieron cargar los grupos");
        }

        const dataGrupos = (await respuestaGrupos.json()) as {
          grupos: Array<{ id: number; nombre: string }>;
        };

        const respuestas = await Promise.all(
          dataGrupos.grupos.map(async (grupo) => {
            const respuestaClasificacion = await fetch(`/api/grupos/${grupo.id}/clasificacion`, {
              cache: "no-store",
            });

            if (!respuestaClasificacion.ok) {
              return null;
            }

            return (await respuestaClasificacion.json()) as ClasificacionGrupo;
          })
        );

        if (!activo) return;

        const validas = respuestas.filter((item): item is ClasificacionGrupo => !!item);
        setTablas(validas.sort((a, b) => a.grupo.nombre.localeCompare(b.grupo.nombre, "es")));
        setEstado("listo");
      } catch (error) {
        if (!activo) return;
        setEstado("error");
        setMensajeError(error instanceof Error ? error.message : "Error inesperado");
      }
    }

    void cargar();

    return () => {
      activo = false;
    };
  }, []);

  const sinDatos = useMemo(() => estado === "listo" && tablas.length === 0, [estado, tablas.length]);

  if (estado === "cargando") {
    return (
      <section className="panel-tarjeta p-6 text-sm text-[var(--tinta-suave)]">
        Cargando clasificaciones de grupos...
      </section>
    );
  }

  if (estado === "error") {
    return (
      <section className="panel-tarjeta border-red-200 bg-[var(--rojo-suave)] p-6 text-sm text-red-800">
        {mensajeError ?? "No se pudo cargar la clasificación."}
      </section>
    );
  }

  if (sinDatos) {
    return (
      <section className="panel-tarjeta p-6 text-sm text-[var(--tinta-suave)]">
        No hay grupos con datos para mostrar por ahora.
      </section>
    );
  }

  return (
    <div className="space-y-5">
      {tablas.map((tabla) => (
        <section key={tabla.grupo.id} className="panel-tarjeta p-4 md:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-black text-[var(--tinta-oscura)]">{tabla.grupo.nombre}</h2>
            <span className="rounded-full border border-[var(--azul)]/25 bg-[var(--azul-suave)] px-3 py-1 text-xs font-semibold text-[var(--tinta-oscura)]">
              {tabla.clasificacion.length} selecciones
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1080px] table-fixed text-sm">
              <colgroup>
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
                <col className="w-1/12" />
              </colgroup>
              <thead>
                <tr className="border-b border-black/15 bg-[var(--azul-suave)] text-center text-[0.78rem] font-bold uppercase tracking-wide text-[var(--tinta-oscura)]">
                  <th className="px-2 py-3">Pos</th>
                  <th className="px-2 py-3">Equipo</th>
                  <th className="px-2 py-3">Pts</th>
                  <th className="px-2 py-3">PJ</th>
                  <th className="px-2 py-3">G</th>
                  <th className="px-2 py-3">E</th>
                  <th className="px-2 py-3">P</th>
                  <th className="px-2 py-3">GF</th>
                  <th className="px-2 py-3">GC</th>
                  <th className="px-2 py-3">DG</th>
                  <th className="px-2 py-3">Fair Play</th>
                  <th className="px-2 py-3">Ranking FIFA</th>
                </tr>
              </thead>
              <tbody>
                {tabla.clasificacion.map((fila) => (
                  <tr key={fila.equipoId} className="border-b border-black/5 text-center odd:bg-white even:bg-[var(--verde-suave)]/45 last:border-none">
                    <td className="px-2 py-3 text-base font-black text-[var(--tinta-oscura)]">{fila.posicion}</td>
                    <td className="px-2 py-3 font-bold text-[var(--tinta-oscura)]">{fila.nombre}</td>
                    <td className="px-2 py-3 text-base font-black text-[var(--azul)]">{fila.puntos}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.jugados}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.ganados}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.empatados}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.perdidos}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.golesFavor}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.golesContra}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.diferenciaGoles}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.fairPlay}</td>
                    <td className="px-2 py-3 font-semibold text-[var(--tinta)]">{fila.rankingFifa ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
