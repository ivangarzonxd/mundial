import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";

type PartidoLocalEquipo = {
  id: number;
  fecha: Date;
  golesLocal: number;
  golesVisitante: number;
  equipoVisitante: { nombre: string } | null;
};

type PartidoVisitanteEquipo = {
  id: number;
  fecha: Date;
  golesLocal: number;
  golesVisitante: number;
  equipoLocal: { nombre: string } | null;
};

export default async function EquipoPage({ params }: { params: Promise<{ id: string }> }) {
  const data = await params;
  const id = Number(data.id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const equipo = await prisma.equipo.findUnique({
    where: { id },
    include: {
      grupo: true,
      jugadores: {
        orderBy: [{ posicion: "asc" }, { dorsal: "asc" }],
      },
      partidosLocal: {
        include: { equipoVisitante: true },
        orderBy: { fecha: "asc" },
      },
      partidosVisitante: {
        include: { equipoLocal: true },
        orderBy: { fecha: "asc" },
      },
    },
  });

  if (!equipo) notFound();

  const partidosLocal = equipo.partidosLocal as unknown as PartidoLocalEquipo[];
  const partidosVisitante = equipo.partidosVisitante as unknown as PartidoVisitanteEquipo[];

  const partidos = [
    ...partidosLocal.map((partido) => ({
      id: partido.id,
      fecha: partido.fecha,
      local: equipo.nombre,
      visitante: partido.equipoVisitante?.nombre ?? "Por definir",
      golesLocal: partido.golesLocal,
      golesVisitante: partido.golesVisitante,
    })),
    ...partidosVisitante.map((partido) => ({
      id: partido.id,
      fecha: partido.fecha,
      local: partido.equipoLocal?.nombre ?? "Por definir",
      visitante: equipo.nombre,
      golesLocal: partido.golesLocal,
      golesVisitante: partido.golesVisitante,
    })),
  ].sort((a, b) => a.fecha.getTime() - b.fecha.getTime());

  return (
    <main className="contenedor-ancho py-8">
      <Link href="/calendario" className="mb-4 inline-block rounded-full border border-[var(--azul)]/30 bg-white px-3 py-1 text-sm font-semibold text-[var(--tinta-oscura)]">
        Volver al calendario
      </Link>

      <section className="panel-tarjeta p-6">
        <div className="grid gap-5 md:grid-cols-[2fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--tinta-suave)]">{equipo.codigoFifa}</p>
            <h1 className="text-4xl font-black text-[var(--tinta-oscura)] md:text-5xl">{equipo.nombre}</h1>
          </div>
          <div className="panel-acento px-5 py-4 text-base">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--tinta-suave)]">Grupo</p>
            <p className="mt-1 text-2xl font-bold text-[var(--tinta-oscura)]">{equipo.grupo?.nombre ?? "Sin grupo"}</p>
            <p className="mt-2 text-sm text-[var(--tinta-suave)]">Jugadores: {equipo.jugadores.length}</p>
          </div>
        </div>
      </section>

      <section className="panel-tarjeta mt-5 p-6">
        <h2 className="mb-4 text-2xl font-bold text-[var(--tinta-oscura)]">Plantilla</h2>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {equipo.jugadores.length === 0 ? (
            <li className="rounded-lg border border-black/10 px-3 py-2 text-sm text-[var(--tinta-suave)]">
              No hay jugadores cargados para este equipo.
            </li>
          ) : null}
          {equipo.jugadores.map((jugador) => (
            <li key={jugador.id} className="rounded-lg border border-black/10 bg-white px-4 py-3 text-base font-medium text-[var(--tinta)]">
              #{jugador.dorsal} {jugador.nombre} - {jugador.posicion}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel-tarjeta mt-5 p-6">
        <h2 className="mb-4 text-2xl font-bold text-[var(--tinta-oscura)]">Partidos</h2>
        <ul className="space-y-3 text-base text-[var(--tinta)]">
          {partidos.length === 0 ? (
            <li className="rounded-lg border border-black/10 px-3 py-2 text-[var(--tinta-suave)]">
              Este equipo aun no tiene partidos en el calendario.
            </li>
          ) : null}
          {partidos.map((partido) => (
            <li key={partido.id} className="rounded-lg border border-black/10 bg-white px-4 py-3">
              <Link href={`/partidos/${partido.id}`} className="underline-offset-2 hover:underline">
                {partido.local} {partido.golesLocal} - {partido.golesVisitante} {partido.visitante}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
