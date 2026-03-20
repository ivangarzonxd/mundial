import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { calcularClasificacion, obtenerMejoresTerceros } from "@/lib/clasificacion";

type EquipoSimple = {
  id: number;
  nombre: string;
  codigoFifa: string;
  banderaUrl: string;
};

type PartidoLlave = {
  id: number;
  numeroOficial: number | null;
  fecha: Date;
  estadio: string;
  ciudad: string;
  estado: string;
  golesLocal: number;
  golesVisitante: number;
  equipoLocal: EquipoSimple | null;
  equipoVisitante: EquipoSimple | null;
  equipoLocalSugerido: EquipoSimple | null;
  equipoVisitanteSugerido: EquipoSimple | null;
};

type PartidoConRelaciones = {
  id: number;
  numeroOficial: number | null;
  fecha: Date;
  estadio: string;
  ciudad: string;
  estado: string;
  golesLocal: number;
  golesVisitante: number;
  equipoLocal: EquipoSimple | null;
  equipoVisitante: EquipoSimple | null;
};

function convertirEquipo(
  equipo:
    | {
        id: number;
        nombre: string;
        codigoFifa: string;
        banderaUrl: string;
      }
    | null
): EquipoSimple | null {
  if (!equipo) return null;
  return {
    id: equipo.id,
    nombre: equipo.nombre,
    codigoFifa: equipo.codigoFifa,
    banderaUrl: equipo.banderaUrl,
  };
}

function partirRondas(partidos: PartidoLlave[]) {
  return {
    dieciseisavos: partidos.filter((p) => (p.numeroOficial ?? 0) >= 73 && (p.numeroOficial ?? 0) <= 88),
    octavos: partidos.filter((p) => (p.numeroOficial ?? 0) >= 89 && (p.numeroOficial ?? 0) <= 96),
    cuartos: partidos.filter((p) => (p.numeroOficial ?? 0) >= 97 && (p.numeroOficial ?? 0) <= 100),
    semifinales: partidos.filter((p) => (p.numeroOficial ?? 0) >= 101 && (p.numeroOficial ?? 0) <= 102),
    tercerPuesto: partidos.filter((p) => (p.numeroOficial ?? 0) === 103),
    final: partidos.filter((p) => (p.numeroOficial ?? 0) === 104),
  };
}

export async function generarLlavesEliminatorias() {
  const [grupos, terceros, partidos] = await Promise.all([
    prisma.grupo.findMany({ select: { id: true, nombre: true }, orderBy: { id: "asc" } }),
    obtenerMejoresTerceros(),
    prisma.partido.findMany({
      where: {
        numeroOficial: {
          gte: 73,
          lte: 104,
        },
      } as Prisma.PartidoWhereInput,
      include: {
        equipoLocal: {
          select: { id: true, nombre: true, codigoFifa: true, banderaUrl: true },
        },
        equipoVisitante: {
          select: { id: true, nombre: true, codigoFifa: true, banderaUrl: true },
        },
      },
      orderBy: { numeroOficial: "asc" } as Prisma.PartidoOrderByWithRelationInput,
    }) as unknown as Promise<PartidoConRelaciones[]>,
  ]);

  const clasificaciones = await Promise.all(grupos.map((g) => calcularClasificacion(g.id)));

  const ganadores = clasificaciones
    .filter(Boolean)
    .map((resultado) => resultado!.clasificacion.find((fila) => fila.posicion === 1))
    .filter(Boolean);

  const segundos = clasificaciones
    .filter(Boolean)
    .map((resultado) => resultado!.clasificacion.find((fila) => fila.posicion === 2))
    .filter(Boolean);

  const clasificados = [...ganadores, ...segundos, ...terceros].map((fila) => ({
    id: fila!.equipoId,
    nombre: fila!.nombre,
    codigoFifa: fila!.codigoFifa,
    banderaUrl: "",
  }));

  while (clasificados.length < 32) {
    clasificados.push({
      id: -(clasificados.length + 1),
      nombre: "Por definir",
      codigoFifa: "PDEF",
      banderaUrl: "",
    });
  }

  const sugerenciasDieciseisavos = Array.from({ length: 16 }, (_, indice) => {
    const local = clasificados[indice] ?? null;
    const visitante = clasificados[31 - indice] ?? null;
    return { local, visitante };
  });

  const partidosConSugerencias: PartidoLlave[] = partidos.map((partido) => {
    let sugeridoLocal: EquipoSimple | null = null;
    let sugeridoVisitante: EquipoSimple | null = null;

    if ((partido.numeroOficial ?? 0) >= 73 && (partido.numeroOficial ?? 0) <= 88) {
      const indice = (partido.numeroOficial ?? 73) - 73;
      const sugerencia = sugerenciasDieciseisavos[indice];
      sugeridoLocal = sugerencia?.local ?? null;
      sugeridoVisitante = sugerencia?.visitante ?? null;
    }

    return {
      id: partido.id,
      numeroOficial: partido.numeroOficial,
      fecha: partido.fecha,
      estadio: partido.estadio,
      ciudad: partido.ciudad,
      estado: partido.estado,
      golesLocal: partido.golesLocal,
      golesVisitante: partido.golesVisitante,
      equipoLocal: convertirEquipo(partido.equipoLocal),
      equipoVisitante: convertirEquipo(partido.equipoVisitante),
      equipoLocalSugerido: sugeridoLocal,
      equipoVisitanteSugerido: sugeridoVisitante,
    };
  });

  return {
    ganadoresDeGrupos: ganadores,
    mejoresTerceros: terceros,
    llavesCompletas: partirRondas(partidosConSugerencias),
    partidos73104ConEquiposRellenados: partidosConSugerencias,
  };
}
