import { NextResponse } from "next/server";

export function respuestaOk(datos: unknown, estado = 200) {
  return NextResponse.json(datos, { status: estado });
}

export function respuestaError(mensaje: string, estado = 400, detalle?: unknown) {
  return NextResponse.json(
    {
      error: true,
      mensaje,
      detalle,
    },
    { status: estado }
  );
}
