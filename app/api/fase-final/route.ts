import { generarLlavesEliminatorias } from "@/lib/fase-final";
import { respuestaError, respuestaOk } from "@/lib/http";

export async function GET() {
  try {
    const resultado = await generarLlavesEliminatorias();
    return respuestaOk(resultado);
  } catch (error) {
    return respuestaError("No se pudo generar la fase final", 500, String(error));
  }
}
