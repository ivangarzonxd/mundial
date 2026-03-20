import type { Prisma } from "@prisma/client";

import Link from "next/link";

import { formatearFechaClienteEspana, formatearHoraEspana } from "@/lib/fechas";
import { prisma } from "@/lib/prisma";

type PartidoCalendario = {
  id: number;
  numeroOficial: number | null;
  fecha: Date;
  ciudad: string;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  golesLocal: number;
  golesVisitante: number;
  grupo: { nombre: string } | null;
  equipoLocal: { id: number; nombre: string } | null;
  equipoVisitante: { id: number; nombre: string } | null;
};

export default async function CalendarioPage() {
  const partidos = (await prisma.partido.findMany({
    include: {
      grupo: { select: { nombre: true } },
      equipoLocal: { select: { id: true, nombre: true } },
      equipoVisitante: { select: { id: true, nombre: true } },
    },
    orderBy: [{ numeroOficial: "asc" }, { id: "asc" }],
  } as Prisma.PartidoFindManyArgs)) as unknown as PartidoCalendario[];

  return (
    <main className="contenedor-ancho py-8">
      <h1 className="encabezado-pagina mb-2 text-3xl font-black">Calendario completo</h1>
      <p className="mb-6 text-sm text-[var(--tinta-suave)]">Partidos de grupos y fase final.</p>

      <div className="space-y-3">
        {partidos.length === 0 ? (
          <article className="panel-tarjeta p-6 text-sm text-[var(--tinta-suave)]">
            Aun no hay partidos cargados en el calendario.
          </article>
        ) : null}

        {partidos.map((partido) => (
          <article key={partido.id} className="panel-tarjeta p-6 md:p-7">
            <div className="grid gap-4 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--tinta-suave)]">
                  Partido {partido.numeroOficial ?? "-"} {partido.grupo ? `- ${partido.grupo.nombre}` : "- Fase final"}
                </p>
                <h2 className="text-2xl font-black text-[var(--tinta-oscura)] md:text-3xl">
                  <Link href={`/partidos/${partido.id}`} className="underline-offset-2 hover:underline">
                    {partido.equipoLocal?.nombre ?? "Por definir"} vs {partido.equipoVisitante?.nombre ?? "Por definir"}
                  </Link>
                </h2>
                <p className="mt-2 text-base font-medium text-[var(--tinta)] md:text-lg">
                  {formatearFechaClienteEspana(partido.fecha)} · {formatearHoraEspana(partido.fecha)} (España) · {partido.ciudad}
                </p>
              </div>

              <div className="self-stretch text-left md:flex md:flex-col md:justify-between md:text-right">
                <p className="text-4xl font-black text-[var(--azul)] md:text-6xl">{partido.golesLocal} - {partido.golesVisitante}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--tinta-suave)]">{partido.estado.replace("_", " ")}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Link className="rounded-full border border-[var(--azul)]/25 bg-[var(--azul-suave)] px-3 py-1.5 font-semibold text-[var(--tinta-oscura)]" href={`/partidos/${partido.id}`}>
                Ver detalle
              </Link>
              {partido.equipoLocal?.id ? (
                <Link className="rounded-full border border-black/15 bg-white px-3 py-1.5 font-semibold" href={`/equipos/${partido.equipoLocal.id}`}>
                  Ver local
                </Link>
              ) : null}
              {partido.equipoVisitante?.id ? (
                <Link className="rounded-full border border-black/15 bg-white px-3 py-1.5 font-semibold" href={`/equipos/${partido.equipoVisitante.id}`}>
                  Ver visitante
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
