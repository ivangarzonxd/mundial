import { prisma } from "@/lib/prisma";
import { respuestaError, respuestaOk } from "@/lib/http";

export async function GET() {
  try {
    const grupos = await prisma.grupo.findMany({
      include: {
        equipos: {
          orderBy: { nombre: "asc" },
        },
      },
      orderBy: { nombre: "asc" },
    });

    return respuestaOk({ grupos });
  } catch (error) {
    return respuestaError("No se pudieron obtener los grupos", 500, String(error));
  }
}
