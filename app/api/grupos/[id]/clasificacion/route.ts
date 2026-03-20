import { calcularClasificacion } from "@/lib/clasificacion";
import { respuestaError, respuestaOk } from "@/lib/http";
import { esquemaIdNumerico } from "@/lib/validaciones";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const parametros = await params;
  const validacionId = esquemaIdNumerico.safeParse(parametros.id);

  if (!validacionId.success) {
    return respuestaError("El id del grupo es invalido", 400, validacionId.error.flatten());
  }

  const resultado = await calcularClasificacion(validacionId.data);
  if (!resultado) {
    return respuestaError("Grupo no encontrado", 404);
  }

  return respuestaOk(resultado);
}
