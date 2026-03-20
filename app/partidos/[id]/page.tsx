import type { Prisma } from "@prisma/client";

import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatearFechaClienteEspana, formatearHoraEspana } from "@/lib/fechas";
import { prisma } from "@/lib/prisma";

type PartidoPublicoDetalle = {
  id: number;
  numeroOficial: number | null;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  fecha: Date;
  estadio: string;
  ciudad: string;
  golesLocal: number;
  golesVisitante: number;
  grupo: { nombre: string } | null;
  equipoLocal: { nombre: string } | null;
  equipoVisitante: { nombre: string } | null;
  goles: Array<{
    id: number;
    minuto: number | null;
    cantidad: number;
    jugador: { nombre: string; equipo: { nombre: string } };
  }>;
  tarjetas: Array<{
    id: number;
    minuto: number | null;
    tipo: "AMARILLA" | "ROJA";
    cantidad: number;
    jugador: { nombre: string; equipo: { nombre: string } };
  }>;
};

type EventoTimeline = {
  id: string;
  minuto: number | null;
  tipo: "GOL" | "TARJETA";
  cantidad: number;
  tarjetaTipo?: "AMARILLA" | "ROJA";
  jugador: string;
  equipo: string;
  lado: "LOCAL" | "VISITANTE" | "OTRO";
};

export default async function PartidoDetallePage({ params }: { params: Promise<{ id: string }> }) {
  const data = await params;
  const id = Number(data.id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const partido = (await prisma.partido.findUnique({
    where: { id },
    include: {
      grupo: true,
      equipoLocal: true,
      equipoVisitante: true,
      goles: {
        include: {
          jugador: {
            include: {
              equipo: true,
            },
          },
        },
      },
      tarjetas: {
        include: {
          jugador: {
            include: {
              equipo: true,
            },
          },
        },
      },
    },
  } as Prisma.PartidoFindUniqueArgs)) as PartidoPublicoDetalle | null;

  if (!partido) notFound();

  const nombreLocal = partido.equipoLocal?.nombre ?? "Por definir";
  const nombreVisitante = partido.equipoVisitante?.nombre ?? "Por definir";

  const eventos: EventoTimeline[] = [
    ...partido.goles.map((gol) => ({
      id: `gol-${gol.id}`,
      minuto: gol.minuto,
      tipo: "GOL" as const,
      cantidad: gol.cantidad,
      jugador: gol.jugador.nombre,
      equipo: gol.jugador.equipo.nombre,
      lado:
        gol.jugador.equipo.nombre === nombreLocal
          ? ("LOCAL" as const)
          : gol.jugador.equipo.nombre === nombreVisitante
            ? ("VISITANTE" as const)
            : ("OTRO" as const),
    })),
    ...partido.tarjetas.map((tarjeta) => ({
      id: `tarjeta-${tarjeta.id}`,
      minuto: tarjeta.minuto,
      tipo: "TARJETA" as const,
      cantidad: tarjeta.cantidad,
      tarjetaTipo: tarjeta.tipo,
      jugador: tarjeta.jugador.nombre,
      equipo: tarjeta.jugador.equipo.nombre,
      lado:
        tarjeta.jugador.equipo.nombre === nombreLocal
          ? ("LOCAL" as const)
          : tarjeta.jugador.equipo.nombre === nombreVisitante
            ? ("VISITANTE" as const)
            : ("OTRO" as const),
    })),
  ].sort((a, b) => {
    const minutoA = a.minuto ?? Number.MAX_SAFE_INTEGER;
    const minutoB = b.minuto ?? Number.MAX_SAFE_INTEGER;
    if (minutoA !== minutoB) return minutoA - minutoB;
    return a.id.localeCompare(b.id);
  });

  return (
    <main className="contenedor-ancho py-8">
      <Link href="/calendario" className="mb-4 inline-block rounded-full border border-[var(--azul)]/30 bg-white px-3 py-1 text-sm font-semibold text-[var(--tinta-oscura)]">
        Volver al calendario
      </Link>

      <section className="panel-tarjeta p-6">
        <p className="text-xs uppercase tracking-wide text-[var(--tinta-suave)]">
          Partido {partido.numeroOficial ?? "-"} {partido.grupo ? `- ${partido.grupo.nombre}` : "- Fase final"}
        </p>
        <h1 className="mt-1 text-3xl font-black text-[var(--tinta-oscura)]">
          {nombreLocal} vs {nombreVisitante}
        </h1>
        <p className="mt-2 text-sm text-[var(--tinta-suave)]">
          {formatearFechaClienteEspana(partido.fecha)} · {formatearHoraEspana(partido.fecha)} (España) - {partido.estadio}, {partido.ciudad}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <p className="text-4xl font-black text-[var(--azul)]">{partido.golesLocal} - {partido.golesVisitante}</p>
          <p className="rounded-full bg-[var(--azul-suave)] px-3 py-1 text-xs font-bold text-[var(--tinta-oscura)]">
            {partido.estado.replace("_", " ")}
          </p>
        </div>
      </section>

      <Card className="mt-5">
        <CardHeader>
          <CardTitle>Timeline de eventos</CardTitle>
        </CardHeader>
        <CardContent>
          {eventos.length === 0 ? (
            <p className="rounded-lg border border-black/10 px-3 py-3 text-sm text-[var(--tinta-suave)]">
              No hay eventos registrados para este partido.
            </p>
          ) : (
            <div className="relative space-y-3">
              <div className="absolute left-[5.55rem] top-0 h-full w-px bg-black/10 md:left-1/2" />

              {eventos.map((evento) => {
                const icono = evento.tipo === "GOL" ? "⚽" : evento.tarjetaTipo === "ROJA" ? "🟥" : "🟨";
                const etiquetaLado = evento.lado === "LOCAL" ? nombreLocal : evento.lado === "VISITANTE" ? nombreVisitante : "Otro";
                const alineacion =
                  evento.lado === "LOCAL"
                    ? "md:mr-[50%] md:pr-8"
                    : evento.lado === "VISITANTE"
                      ? "md:ml-[50%] md:pl-8"
                      : "md:mx-auto md:max-w-md";

                return (
                  <div key={evento.id} className={`relative ${alineacion}`}>
                    <div className="absolute left-[5.1rem] top-5 h-3 w-3 rounded-full bg-[var(--acento)] md:left-1/2 md:-translate-x-1/2" />

                    <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-[var(--crema)]/50 p-3">
                      <div className="min-w-16 text-right text-sm font-bold text-[var(--tinta)]">
                        {evento.minuto ? `${evento.minuto}'` : "--'"}
                      </div>

                      <Separator className="h-10 w-px border-l" />

                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base leading-none">{icono}</span>
                          <Badge className="bg-white">{evento.tipo === "GOL" ? "Gol" : `Tarjeta ${evento.tarjetaTipo}`}</Badge>
                          <Badge className="bg-white">{etiquetaLado}</Badge>
                        </div>
                        <p className="text-sm font-semibold text-[var(--tinta)]">{evento.jugador}</p>
                        <p className="text-xs text-[var(--tinta-suave)]">
                          {evento.equipo} {evento.cantidad > 1 ? `x${evento.cantidad}` : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
