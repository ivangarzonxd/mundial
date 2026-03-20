import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

type TarjetaConEquipo = {
	tipo: "AMARILLA" | "ROJA";
	cantidad: number;
	jugador: {
		equipoId: number;
	};
};

type PartidoFinalizado = {
	equipoLocalId: number | null;
	equipoVisitanteId: number | null;
	golesLocal: number;
	golesVisitante: number;
	tarjetas: TarjetaConEquipo[];
};

type GrupoConDatos = {
	id: number;
	nombre: string;
	equipos: Array<{
		id: number;
		nombre: string;
		codigoFifa: string;
		rankingFifa: number | null;
	}>;
	partidos: PartidoFinalizado[];
};

type Estadistica = {
	equipoId: number;
	nombre: string;
	codigoFifa: string;
	rankingFifa: number | null;
	grupoId: number;
	grupoNombre: string;
	puntos: number;
	jugados: number;
	ganados: number;
	empatados: number;
	perdidos: number;
	golesFavor: number;
	golesContra: number;
	diferenciaGoles: number;
	fairPlay: number;
};

export type FilaClasificacion = Estadistica & {
	posicion: number;
};

function crearEstadistica(
	equipo: {
		id: number;
		nombre: string;
		codigoFifa: string;
		rankingFifa: number | null;
	},
	grupoId: number,
	grupoNombre: string
): Estadistica {
	return {
		equipoId: equipo.id,
		nombre: equipo.nombre,
		codigoFifa: equipo.codigoFifa,
		rankingFifa: equipo.rankingFifa,
		grupoId,
		grupoNombre,
		puntos: 0,
		jugados: 0,
		ganados: 0,
		empatados: 0,
		perdidos: 0,
		golesFavor: 0,
		golesContra: 0,
		diferenciaGoles: 0,
		fairPlay: 0,
	};
}

function aplicarPartido(
	local: Estadistica,
	visitante: Estadistica,
	golesLocal: number,
	golesVisitante: number
) {
	local.jugados += 1;
	visitante.jugados += 1;

	local.golesFavor += golesLocal;
	local.golesContra += golesVisitante;
	local.diferenciaGoles = local.golesFavor - local.golesContra;

	visitante.golesFavor += golesVisitante;
	visitante.golesContra += golesLocal;
	visitante.diferenciaGoles = visitante.golesFavor - visitante.golesContra;

	if (golesLocal > golesVisitante) {
		local.ganados += 1;
		visitante.perdidos += 1;
		local.puntos += 3;
		return;
	}

	if (golesLocal < golesVisitante) {
		visitante.ganados += 1;
		local.perdidos += 1;
		visitante.puntos += 3;
		return;
	}

	local.empatados += 1;
	visitante.empatados += 1;
	local.puntos += 1;
	visitante.puntos += 1;
}

function compararPorCriteriosBase(a: Estadistica, b: Estadistica) {
	if (a.puntos !== b.puntos) return b.puntos - a.puntos;
	if (a.diferenciaGoles !== b.diferenciaGoles) return b.diferenciaGoles - a.diferenciaGoles;
	if (a.golesFavor !== b.golesFavor) return b.golesFavor - a.golesFavor;
	return 0;
}

function compararFairPlayYRanking(a: Estadistica, b: Estadistica) {
	if (a.fairPlay !== b.fairPlay) return a.fairPlay - b.fairPlay;

	const rankingA = a.rankingFifa ?? Number.MAX_SAFE_INTEGER;
	const rankingB = b.rankingFifa ?? Number.MAX_SAFE_INTEGER;
	if (rankingA !== rankingB) return rankingA - rankingB;

	return a.nombre.localeCompare(b.nombre, "es");
}

function generarMiniLiga(
	empatados: Estadistica[],
	partidosFinalizados: Array<{
		equipoLocalId: number | null;
		equipoVisitanteId: number | null;
		golesLocal: number;
		golesVisitante: number;
	}>
) {
	const ids = new Set(empatados.map((e) => e.equipoId));
	const miniMapa = new Map<number, Estadistica>();

	for (const equipo of empatados) {
		miniMapa.set(equipo.equipoId, {
			...equipo,
			puntos: 0,
			jugados: 0,
			ganados: 0,
			empatados: 0,
			perdidos: 0,
			golesFavor: 0,
			golesContra: 0,
			diferenciaGoles: 0,
		});
	}

	for (const partido of partidosFinalizados) {
		if (!partido.equipoLocalId || !partido.equipoVisitanteId) continue;
		if (!ids.has(partido.equipoLocalId) || !ids.has(partido.equipoVisitanteId)) continue;

		const local = miniMapa.get(partido.equipoLocalId);
		const visitante = miniMapa.get(partido.equipoVisitanteId);
		if (!local || !visitante) continue;

		aplicarPartido(local, visitante, partido.golesLocal, partido.golesVisitante);
	}

	return miniMapa;
}

function resolverEmpateGrupo(
	grupoEmpatado: Estadistica[],
	partidosFinalizados: Array<{
		equipoLocalId: number | null;
		equipoVisitanteId: number | null;
		golesLocal: number;
		golesVisitante: number;
	}>
) {
	if (grupoEmpatado.length <= 1) {
		return grupoEmpatado;
	}

	const miniLiga = generarMiniLiga(grupoEmpatado, partidosFinalizados);
	const ordenMini = [...grupoEmpatado].sort((a, b) => {
		const miniA = miniLiga.get(a.equipoId);
		const miniB = miniLiga.get(b.equipoId);
		if (!miniA || !miniB) return 0;

		const baseMini = compararPorCriteriosBase(miniA, miniB);
		if (baseMini !== 0) return baseMini;
		return 0;
	});

	const resuelto: Estadistica[] = [];
	let i = 0;
	while (i < ordenMini.length) {
		const bloque = [ordenMini[i]];
		let j = i + 1;

		while (j < ordenMini.length) {
			const miniPrimero = miniLiga.get(ordenMini[i].equipoId);
			const miniActual = miniLiga.get(ordenMini[j].equipoId);
			if (!miniPrimero || !miniActual) break;

			if (compararPorCriteriosBase(miniPrimero, miniActual) !== 0) break;
			bloque.push(ordenMini[j]);
			j += 1;
		}

		if (bloque.length === 1) {
			resuelto.push(bloque[0]);
		} else if (bloque.length === grupoEmpatado.length) {
			resuelto.push(...bloque.sort(compararFairPlayYRanking));
		} else {
			resuelto.push(...resolverEmpateGrupo(bloque, partidosFinalizados));
		}

		i = j;
	}

	return resuelto;
}

export async function calcularClasificacion(grupoId: number) {
	const grupo = (await prisma.grupo.findUnique({
		where: { id: grupoId },
		include: {
			equipos: {
				orderBy: { nombre: "asc" },
			},
			partidos: {
				where: {
					estado: "FINALIZADO",
				} as Prisma.PartidoWhereInput,
				include: {
					tarjetas: {
						include: {
							jugador: {
								select: { equipoId: true },
							},
						},
					},
				},
			},
		},
	}) as GrupoConDatos | null);

	if (!grupo) {
		return null;
	}

	const mapa = new Map<number, Estadistica>();
	for (const equipo of grupo.equipos) {
		mapa.set(equipo.id, crearEstadistica(equipo, grupo.id, grupo.nombre));
	}

	for (const partido of grupo.partidos) {
		if (!partido.equipoLocalId || !partido.equipoVisitanteId) continue;

		const local = mapa.get(partido.equipoLocalId);
		const visitante = mapa.get(partido.equipoVisitanteId);
		if (!local || !visitante) continue;

		aplicarPartido(local, visitante, partido.golesLocal, partido.golesVisitante);

		for (const tarjeta of partido.tarjetas) {
			const penalizacion = tarjeta.tipo === "AMARILLA" ? 1 : 3;
			const equipoId = tarjeta.jugador.equipoId;
			const equipo = mapa.get(equipoId);
			if (!equipo) continue;
			equipo.fairPlay += penalizacion * tarjeta.cantidad;
		}
	}

	const listaBase = [...mapa.values()].sort((a, b) => {
		const criterio = compararPorCriteriosBase(a, b);
		if (criterio !== 0) return criterio;
		return 0;
	});

	const resuelto: Estadistica[] = [];
	let i = 0;
	while (i < listaBase.length) {
		const empatados = [listaBase[i]];
		let j = i + 1;

		while (
			j < listaBase.length &&
			compararPorCriteriosBase(listaBase[i], listaBase[j]) === 0
		) {
			empatados.push(listaBase[j]);
			j += 1;
		}

		const bloqueResuelto = resolverEmpateGrupo(
			empatados,
			grupo.partidos.map((partido) => ({
				equipoLocalId: partido.equipoLocalId,
				equipoVisitanteId: partido.equipoVisitanteId,
				golesLocal: partido.golesLocal,
				golesVisitante: partido.golesVisitante,
			}))
		);

		resuelto.push(...bloqueResuelto);
		i = j;
	}

	const clasificacionFinal = resuelto.map((fila, indice) => ({
		...fila,
		posicion: indice + 1,
	}));

	return {
		grupo: {
			id: grupo.id,
			nombre: grupo.nombre,
		},
		clasificacion: clasificacionFinal,
	};
}

export async function obtenerMejoresTerceros() {
	const grupos = await prisma.grupo.findMany({
		select: { id: true },
		orderBy: { id: "asc" },
	});

	const terceros: FilaClasificacion[] = [];

	for (const grupo of grupos) {
		const resultado = await calcularClasificacion(grupo.id);
		if (!resultado) continue;

		const tercero = resultado.clasificacion.find((fila) => fila.posicion === 3);
		if (tercero) terceros.push(tercero);
	}

	const ordenados = [...terceros].sort((a, b) => {
		const base = compararPorCriteriosBase(a, b);
		if (base !== 0) return base;
		return compararFairPlayYRanking(a, b);
	});

	return ordenados.slice(0, 8);
}
