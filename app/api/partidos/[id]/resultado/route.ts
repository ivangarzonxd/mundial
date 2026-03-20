import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { exigirAdmin } from "@/lib/autenticacion";
import { respuestaError, respuestaOk } from "@/lib/http";
import { esquemaActualizarResultado, esquemaIdNumerico } from "@/lib/validaciones";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const bloqueo = await exigirAdmin();
  if (bloqueo) return bloqueo;

  const parametros = await params;
  const validacionId = esquemaIdNumerico.safeParse(parametros.id);
  if (!validacionId.success) {
    return respuestaError("El id del partido es invalido", 400, validacionId.error.flatten());
  }

  const cuerpo = await request.json();
  const validacion = esquemaActualizarResultado.safeParse(cuerpo);
  if (!validacion.success) {
    return respuestaError("Datos invalidos para actualizar resultado", 400, validacion.error.flatten());
  }

  const partido = await prisma.partido.findUnique({ where: { id: validacionId.data } });
  if (!partido) {
    return respuestaError("Partido no encontrado", 404);
  }

  const actualizado = await prisma.partido.update({
    where: { id: validacionId.data },
    data: {
      golesLocal: validacion.data.golesLocal,
      golesVisitante: validacion.data.golesVisitante,
      estado: validacion.data.estado,
    } as Prisma.PartidoUpdateInput,
  });

  return respuestaOk({
    mensaje: "Resultado actualizado correctamente",
    partido: actualizado,
  });
}
