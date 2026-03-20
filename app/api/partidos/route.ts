import { prisma } from "@/lib/prisma";
import { respuestaError, respuestaOk } from "@/lib/http";

export async function GET() {
  try {
    const partidos = await prisma.partido.findMany({
      include: {
        equipoLocal: true,
        equipoVisitante: true,
        grupo: true,
      },
      orderBy: { fecha: "asc" },
    });

    return respuestaOk({ partidos });
  } catch (error) {
    return respuestaError("No se pudieron obtener los partidos", 500, String(error));
  }
}
