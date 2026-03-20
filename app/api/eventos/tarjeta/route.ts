import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { exigirAdmin } from "@/lib/autenticacion";
import { respuestaError, respuestaOk } from "@/lib/http";
import { esquemaEventoTarjeta } from "@/lib/validaciones";

export async function POST(request: Request) {
  const bloqueo = await exigirAdmin();
  if (bloqueo) return bloqueo;

  const cuerpo = await request.json();
  const validacion = esquemaEventoTarjeta.safeParse(cuerpo);
  if (!validacion.success) {
    return respuestaError("Datos invalidos para evento de tarjeta", 400, validacion.error.flatten());
  }

  const partido = await prisma.partido.findUnique({
    where: { id: validacion.data.partidoId },
    select: {
      id: true,
      equipoLocalId: true,
      equipoVisitanteId: true,
    },
  });
  if (!partido) {
    return respuestaError("Partido no encontrado", 404);
  }

  const jugador = await prisma.jugador.findUnique({
    where: { id: validacion.data.jugadorId },
    select: { id: true, equipoId: true, nombre: true },
  });
  if (!jugador) {
    return respuestaError("Jugador no encontrado", 404);
  }

  const perteneceAlPartido =
    jugador.equipoId === partido.equipoLocalId || jugador.equipoId === partido.equipoVisitanteId;

  if (!perteneceAlPartido) {
    return respuestaError("El jugador no pertenece a ninguno de los equipos del partido", 400);
  }

  const evento = await prisma.tarjeta.create({
    data: {
      partidoId: validacion.data.partidoId,
      jugadorId: validacion.data.jugadorId,
      minuto: validacion.data.minuto,
      tipo: validacion.data.tipo,
      cantidad: validacion.data.cantidad,
    } as unknown as Prisma.TarjetaUncheckedCreateInput,
    include: {
      jugador: {
        include: {
          equipo: true,
        },
      },
    },
  });

  return respuestaOk(
    {
      mensaje: "Tarjeta registrada correctamente",
      evento,
    },
    201
  );
}
