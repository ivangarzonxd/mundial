import Link from "next/link";

import { prisma } from "@/lib/prisma";

export default async function GoleadoresPage() {
  const goles = await prisma.gol.findMany({
    include: {
      jugador: {
        include: {
          equipo: true,
        },
      },
    },
  });

  const tabla = new Map<number, { jugadorId: number; nombre: string; equipoId: number; equipo: string; goles: number }>();

  for (const gol of goles) {
    const actual = tabla.get(gol.jugadorId);
    if (actual) {
      actual.goles += gol.cantidad;
      continue;
    }

    tabla.set(gol.jugadorId, {
      jugadorId: gol.jugadorId,
      nombre: gol.jugador.nombre,
      equipoId: gol.jugador.equipoId,
      equipo: gol.jugador.equipo.nombre,
      goles: gol.cantidad,
    });
  }

  const ranking = [...tabla.values()].sort((a, b) => b.goles - a.goles || a.nombre.localeCompare(b.nombre));

  return (
    <main className="contenedor-ancho py-8">
      <h1 className="encabezado-pagina mb-2 text-3xl font-black">Tabla de goleadores</h1>
      <p className="mb-6 text-sm text-[var(--tinta-suave)]">Actualizada con eventos registrados en admin.</p>

      <section className="panel-tarjeta p-4">
        <ol className="space-y-2">
          {ranking.length === 0 ? <li className="text-sm text-[var(--tinta-suave)]">Aun no hay goles registrados.</li> : null}
          {ranking.map((fila, index) => (
            <li key={fila.jugadorId} className="flex items-center justify-between rounded-lg border border-black/10 bg-white px-3 py-2 text-sm">
              <div>
                <p className="font-bold text-[var(--tinta-oscura)]">{index + 1}. {fila.nombre}</p>
                <Link href={`/equipos/${fila.equipoId}`} className="text-[var(--tinta-suave)] underline-offset-2 hover:underline">
                  {fila.equipo}
                </Link>
              </div>
              <p className="text-lg font-black text-[var(--azul)]">{fila.goles}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
