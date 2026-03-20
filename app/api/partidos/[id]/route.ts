import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { respuestaError, respuestaOk } from "@/lib/http";
import { esquemaIdNumerico } from "@/lib/validaciones";

type PartidoDetalle = {
  id: number;
  numeroOficial: number | null;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  fecha: Date;
  estadio: string;
  ciudad: string;
  golesLocal: number;
  golesVisitante: number;
  equipoLocal: unknown;
  equipoVisitante: unknown;
  goles: unknown[];
  tarjetas: unknown[];
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const parametros = await params;
  const validacionId = esquemaIdNumerico.safeParse(parametros.id);

  if (!validacionId.success) {
    return respuestaError("El id del partido es invalido", 400, validacionId.error.flatten());
  }

  const partido = (await prisma.partido.findUnique({
    where: { id: validacionId.data },
    include: {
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
  } as Prisma.PartidoFindUniqueArgs)) as PartidoDetalle | null;

  if (!partido) {
    return respuestaError("Partido no encontrado", 404);
  }

  return respuestaOk({
    partido: {
      id: partido.id,
      numeroOficial: partido.numeroOficial,
      estado: partido.estado,
      fecha: partido.fecha,
      estadio: partido.estadio,
      ciudad: partido.ciudad,
      equipos: {
        local: partido.equipoLocal,
        visitante: partido.equipoVisitante,
      },
      resultado: {
        golesLocal: partido.golesLocal,
        golesVisitante: partido.golesVisitante,
      },
      eventos: {
        goles: partido.goles,
        tarjetas: partido.tarjetas,
      },
    },
  });
}
