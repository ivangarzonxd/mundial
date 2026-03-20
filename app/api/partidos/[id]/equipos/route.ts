import { prisma } from "@/lib/prisma";
import { exigirAdmin } from "@/lib/autenticacion";
import { respuestaError, respuestaOk } from "@/lib/http";
import { esquemaActualizarEquiposPartido, esquemaIdNumerico } from "@/lib/validaciones";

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
  const validacion = esquemaActualizarEquiposPartido.safeParse(cuerpo);
  if (!validacion.success) {
    return respuestaError("Datos invalidos para actualizar equipos", 400, validacion.error.flatten());
  }

  const partido = await prisma.partido.findUnique({ where: { id: validacionId.data } });
  if (!partido) {
    return respuestaError("Partido no encontrado", 404);
  }

  const ids = [validacion.data.equipoLocalId, validacion.data.equipoVisitanteId].filter(
    (id): id is number => typeof id === "number"
  );

  if (ids.length > 0) {
    const equipos = await prisma.equipo.findMany({ where: { id: { in: ids } }, select: { id: true } });
    if (equipos.length !== ids.length) {
      return respuestaError("Uno o mas equipos no existen", 400);
    }
  }

  if (
    validacion.data.equipoLocalId !== undefined &&
    validacion.data.equipoVisitanteId !== undefined &&
    validacion.data.equipoLocalId === validacion.data.equipoVisitanteId
  ) {
    return respuestaError("Un equipo no puede jugar contra si mismo", 400);
  }

  const actualizado = await prisma.partido.update({
    where: { id: validacionId.data },
    data: {
      ...(validacion.data.equipoLocalId !== undefined ? { equipoLocalId: validacion.data.equipoLocalId } : {}),
      ...(validacion.data.equipoVisitanteId !== undefined
        ? { equipoVisitanteId: validacion.data.equipoVisitanteId }
        : {}),
    },
    include: {
      equipoLocal: true,
      equipoVisitante: true,
    },
  });

  return respuestaOk({
    mensaje: "Equipos del partido actualizados",
    partido: actualizado,
  });
}
