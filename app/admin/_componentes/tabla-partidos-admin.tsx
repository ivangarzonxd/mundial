"use client";

import Link from "next/link";

import { EditorResultado } from "@/app/admin/_componentes/editor-resultado";

type PartidoResumen = {
  id: number;
  numeroOficial: number | null;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  golesLocal: number;
  golesVisitante: number;
  grupo: { nombre: string } | null;
  equipoLocal: { nombre: string } | null;
  equipoVisitante: { nombre: string } | null;
};

export function TablaPartidosAdmin({ partidos }: { partidos: PartidoResumen[] }) {
  return (
    <div className="space-y-3">
      {partidos.map((partido) => (
        <article key={partido.id} className="panel-tarjeta p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[var(--tinta-suave)]">
                #{partido.numeroOficial ?? "-"} {partido.grupo ? `- ${partido.grupo.nombre}` : "- Fase final"}
              </p>
              <h2 className="text-lg font-bold text-[var(--tinta-oscura)]">
                {partido.equipoLocal?.nombre ?? "Por definir"} vs {partido.equipoVisitante?.nombre ?? "Por definir"}
              </h2>
            </div>
            <Link
              href={`/admin/partidos/${partido.id}`}
              className="rounded-lg border border-[var(--azul)]/25 bg-[var(--azul-suave)] px-3 py-1.5 text-sm font-semibold text-[var(--tinta-oscura)]"
            >
              Editar eventos
            </Link>
          </div>

          <EditorResultado
            partidoId={partido.id}
            golesLocal={partido.golesLocal}
            golesVisitante={partido.golesVisitante}
            estado={partido.estado}
            compacto
          />
        </article>
      ))}
    </div>
  );
}
