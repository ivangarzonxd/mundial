import type { Prisma } from "@prisma/client";

import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";

import { opcionesAuth, esSesionAdmin } from "@/lib/autenticacion";
import { calcularClasificacion, obtenerMejoresTerceros } from "@/lib/clasificacion";
import { prisma } from "@/lib/prisma";
import { BarraAdmin } from "@/app/admin/_componentes/barra-admin";
import { PanelDetallePartido } from "@/app/admin/_componentes/panel-detalle-partido";

type PartidoAdminDetalle = {
  id: number;
  numeroOficial: number | null;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  golesLocal: number;
  golesVisitante: number;
  equipoLocalId: number | null;
  equipoVisitanteId: number | null;
  equipoLocal: { id: number; nombre: string } | null;
  equipoVisitante: { id: number; nombre: string } | null;
  goles: Array<{
    id: number;
    minuto: number | null;
    cantidad: number;
    jugador: { nombre: string; equipo: { nombre: string } };
  }>;
  tarjetas: Array<{
    id: number;
    minuto: number | null;
    tipo: "AMARILLA" | "ROJA";
    cantidad: number;
    jugador: { nombre: string; equipo: { nombre: string } };
  }>;
};

export default async function AdminDetallePartidoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const sesion = await getServerSession(opcionesAuth);
  const usuarioAdmin = process.env.ADMIN_USUARIO ?? "admin";

  if (!esSesionAdmin(sesion?.user?.email ?? null, usuarioAdmin)) {
    const data = await params;
    redirect(`/admin/login?next=/admin/partidos/${data.id}`);
  }

  const data = await params;
  const id = Number(data.id);
  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  const partido = (await prisma.partido.findUnique({
    where: { id },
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
  } as Prisma.PartidoFindUniqueArgs)) as PartidoAdminDetalle | null;

  if (!partido) {
    notFound();
  }

  const equiposIdsPartido = [partido.equipoLocalId, partido.equipoVisitanteId].filter(
    (valor): valor is number => typeof valor === "number"
  );

  const jugadores = equiposIdsPartido.length
    ? await prisma.jugador.findMany({
        where: { equipoId: { in: equiposIdsPartido } },
        include: { equipo: true },
        orderBy: [{ equipoId: "asc" }, { nombre: "asc" }],
      })
    : [];

  const equiposOpcionesBase = await prisma.equipo.findMany({
    where: {
      nombre: {
        not: "Por definir",
      },
    },
    include: {
      grupo: {
        select: { nombre: true },
      },
    },
    orderBy: [{ grupoId: "asc" }, { nombre: "asc" }],
  });

  let equiposOpciones = equiposOpcionesBase;

  if ((partido.numeroOficial ?? 0) >= 73) {
    const grupos = await prisma.grupo.findMany({
      select: { id: true },
      orderBy: { id: "asc" },
    });

    const clasificaciones = await Promise.all(grupos.map((grupo) => calcularClasificacion(grupo.id)));
    const terceros = await obtenerMejoresTerceros();

    const idsPosibles = new Set<number>();

    for (const clasificacion of clasificaciones) {
      if (!clasificacion) continue;

      for (const fila of clasificacion.clasificacion) {
        if (fila.posicion === 1 || fila.posicion === 2) {
          idsPosibles.add(fila.equipoId);
        }
      }
    }

    for (const tercero of terceros) {
      idsPosibles.add(tercero.equipoId);
    }

    const filtrados = equiposOpcionesBase.filter((equipo) => idsPosibles.has(equipo.id));
    if (filtrados.length > 0) {
      equiposOpciones = filtrados;
    }
  }

  return (
    <>
      <BarraAdmin />
      <PanelDetallePartido
        partidoId={partido.id}
        numeroOficial={partido.numeroOficial}
        estado={partido.estado}
        golesLocal={partido.golesLocal}
        golesVisitante={partido.golesVisitante}
        equipoLocal={partido.equipoLocal}
        equipoVisitante={partido.equipoVisitante}
        jugadores={jugadores.map((jugador) => ({
          id: jugador.id,
          nombre: jugador.nombre,
          equipoId: jugador.equipoId,
          equipoNombre: jugador.equipo.nombre,
        }))}
        equiposOpciones={equiposOpciones.map((equipo) => ({
          id: equipo.id,
          nombre: equipo.nombre,
          grupo: equipo.grupo?.nombre ?? null,
        }))}
        goles={partido.goles.map((gol) => ({
          id: gol.id,
          minuto: gol.minuto,
          cantidad: gol.cantidad,
          jugador: {
            nombre: gol.jugador.nombre,
            equipo: {
              nombre: gol.jugador.equipo.nombre,
            },
          },
        }))}
        tarjetas={partido.tarjetas.map((tarjeta) => ({
          id: tarjeta.id,
          minuto: tarjeta.minuto,
          tipo: tarjeta.tipo,
          cantidad: tarjeta.cantidad,
          jugador: {
            nombre: tarjeta.jugador.nombre,
            equipo: {
              nombre: tarjeta.jugador.equipo.nombre,
            },
          },
        }))}
      />
    </>
  );
}
