"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { EditorResultado } from "@/app/admin/_componentes/editor-resultado";

type OpcionEquipo = {
  id: number;
  nombre: string;
  grupo: string | null;
};

type JugadorOpcion = {
  id: number;
  nombre: string;
  equipoId: number;
  equipoNombre: string;
};

type EventoGol = {
  id: number;
  minuto: number | null;
  cantidad: number;
  jugador: {
    nombre: string;
    equipo: { nombre: string };
  };
};

type EventoTarjeta = {
  id: number;
  minuto: number | null;
  tipo: "AMARILLA" | "ROJA";
  cantidad: number;
  jugador: {
    nombre: string;
    equipo: { nombre: string };
  };
};

type Props = {
  partidoId: number;
  numeroOficial: number | null;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  golesLocal: number;
  golesVisitante: number;
  equipoLocal: { id: number; nombre: string } | null;
  equipoVisitante: { id: number; nombre: string } | null;
  jugadores: JugadorOpcion[];
  equiposOpciones: OpcionEquipo[];
  goles: EventoGol[];
  tarjetas: EventoTarjeta[];
};

function esPorDefinir(nombre?: string | null) {
  return (nombre ?? "").toLowerCase().includes("por definir");
}

export function PanelDetallePartido(props: Props) {
  const router = useRouter();

  const [golJugadorId, setGolJugadorId] = useState<number>(props.jugadores[0]?.id ?? 0);
  const [golMinuto, setGolMinuto] = useState(1);
  const [golCantidad, setGolCantidad] = useState(1);

  const [tarjetaJugadorId, setTarjetaJugadorId] = useState<number>(props.jugadores[0]?.id ?? 0);
  const [tarjetaMinuto, setTarjetaMinuto] = useState(1);
  const [tarjetaTipo, setTarjetaTipo] = useState<"AMARILLA" | "ROJA">("AMARILLA");
  const [tarjetaCantidad, setTarjetaCantidad] = useState(1);

  const [equipoLocalId, setEquipoLocalId] = useState<number>(props.equiposOpciones[0]?.id ?? 0);
  const [equipoVisitanteId, setEquipoVisitanteId] = useState<number>(props.equiposOpciones[0]?.id ?? 0);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  async function actualizarEquipo(lado: "local" | "visitante") {
    const idSeleccionado = lado === "local" ? equipoLocalId : equipoVisitanteId;
    if (!idSeleccionado) return;

    setGuardando(true);
    setMensaje(null);

    const respuesta = await fetch(`/api/partidos/${props.partidoId}/equipos`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lado === "local" ? { equipoLocalId: idSeleccionado } : { equipoVisitanteId: idSeleccionado }),
    });

    if (!respuesta.ok) {
      const data = await respuesta.json().catch(() => null);
      setMensaje(data?.mensaje || "No se pudo actualizar el equipo");
      setGuardando(false);
      return;
    }

    setMensaje("Equipo asignado correctamente");
    setGuardando(false);
    router.refresh();
  }

  async function registrarGol(event: FormEvent) {
    event.preventDefault();
    if (!golJugadorId) return;

    setGuardando(true);
    setMensaje(null);

    const respuesta = await fetch("/api/eventos/gol", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partidoId: props.partidoId,
        jugadorId: golJugadorId,
        minuto: golMinuto,
        cantidad: golCantidad,
      }),
    });

    if (!respuesta.ok) {
      const data = await respuesta.json().catch(() => null);
      setMensaje(data?.mensaje || "No se pudo registrar el gol");
      setGuardando(false);
      return;
    }

    setMensaje("Gol registrado");
    setGuardando(false);
    router.refresh();
  }

  async function registrarTarjeta(event: FormEvent) {
    event.preventDefault();
    if (!tarjetaJugadorId) return;

    setGuardando(true);
    setMensaje(null);

    const respuesta = await fetch("/api/eventos/tarjeta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partidoId: props.partidoId,
        jugadorId: tarjetaJugadorId,
        minuto: tarjetaMinuto,
        tipo: tarjetaTipo,
        cantidad: tarjetaCantidad,
      }),
    });

    if (!respuesta.ok) {
      const data = await respuesta.json().catch(() => null);
      setMensaje(data?.mensaje || "No se pudo registrar la tarjeta");
      setGuardando(false);
      return;
    }

    setMensaje("Tarjeta registrada");
    setGuardando(false);
    router.refresh();
  }

  return (
    <main className="min-h-screen">
      <section className="contenedor-ancho py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[var(--tinta-suave)]">Partido #{props.numeroOficial ?? "-"}</p>
            <h1 className="text-3xl font-black text-[var(--tinta-oscura)]">
              {props.equipoLocal?.nombre ?? "Por definir"} vs {props.equipoVisitante?.nombre ?? "Por definir"}
            </h1>
          </div>
          <Link
            href="/admin/partidos"
            className="rounded-lg border border-[var(--azul)]/25 bg-white px-3 py-1.5 text-sm font-semibold text-[var(--tinta-oscura)] hover:bg-[var(--azul-suave)]"
          >
            Volver
          </Link>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <EditorResultado
            partidoId={props.partidoId}
            golesLocal={props.golesLocal}
            golesVisitante={props.golesVisitante}
            estado={props.estado}
          />

          <section className="panel-tarjeta space-y-3 p-5">
            <h2 className="text-lg font-bold text-[var(--tinta-oscura)]">Asignar equipos playoff</h2>
            <p className="text-sm text-[var(--tinta-suave)]">Solo aparece si un lado esta en estado Por definir.</p>

            {esPorDefinir(props.equipoLocal?.nombre) ? (
              <div className="flex flex-wrap items-end gap-2">
                <label className="space-y-1 text-sm">
                  <span className="font-semibold text-[var(--tinta)]">Equipo local</span>
                  <select
                    value={equipoLocalId}
                    onChange={(e) => setEquipoLocalId(Number(e.target.value))}
                    className="min-w-56 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
                  >
                    {props.equiposOpciones.map((equipo) => (
                      <option key={equipo.id} value={equipo.id}>
                        {equipo.nombre} {equipo.grupo ? `(${equipo.grupo})` : ""}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => actualizarEquipo("local")}
                  disabled={guardando}
                  className="rounded-lg bg-[var(--azul)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  Guardar local
                </button>
              </div>
            ) : (
              <p className="text-sm text-[var(--tinta)]">Local ya definido.</p>
            )}

            {esPorDefinir(props.equipoVisitante?.nombre) ? (
              <div className="flex flex-wrap items-end gap-2">
                <label className="space-y-1 text-sm">
                  <span className="font-semibold text-[var(--tinta)]">Equipo visitante</span>
                  <select
                    value={equipoVisitanteId}
                    onChange={(e) => setEquipoVisitanteId(Number(e.target.value))}
                    className="min-w-56 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
                  >
                    {props.equiposOpciones.map((equipo) => (
                      <option key={equipo.id} value={equipo.id}>
                        {equipo.nombre} {equipo.grupo ? `(${equipo.grupo})` : ""}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => actualizarEquipo("visitante")}
                  disabled={guardando}
                  className="rounded-lg bg-[var(--azul)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  Guardar visitante
                </button>
              </div>
            ) : (
              <p className="text-sm text-[var(--tinta)]">Visitante ya definido.</p>
            )}
          </section>

          <form onSubmit={registrarGol} className="panel-tarjeta space-y-3 p-5">
            <h2 className="text-lg font-bold text-[var(--tinta-oscura)]">Registrar gol</h2>
            <label className="block space-y-1 text-sm">
              <span className="font-semibold text-[var(--tinta)]">Jugador</span>
              <select
                value={golJugadorId}
                onChange={(e) => setGolJugadorId(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
              >
                {props.jugadores.map((jugador) => (
                  <option key={jugador.id} value={jugador.id}>
                    {jugador.nombre} - {jugador.equipoNombre}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1 text-sm">
              <span className="font-semibold text-[var(--tinta)]">Minuto</span>
              <input
                type="number"
                min={1}
                max={130}
                value={golMinuto}
                onChange={(e) => setGolMinuto(Number(e.target.value))}
                className="w-24 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="font-semibold text-[var(--tinta)]">Cantidad</span>
              <input
                type="number"
                min={1}
                max={20}
                value={golCantidad}
                onChange={(e) => setGolCantidad(Number(e.target.value))}
                className="w-24 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
              />
            </label>
            <button
              disabled={guardando || props.jugadores.length === 0}
              className="rounded-lg bg-[var(--azul)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              Guardar gol
            </button>
          </form>

          <form onSubmit={registrarTarjeta} className="panel-tarjeta space-y-3 p-5">
            <h2 className="text-lg font-bold text-[var(--tinta-oscura)]">Registrar tarjeta</h2>
            <label className="block space-y-1 text-sm">
              <span className="font-semibold text-[var(--tinta)]">Jugador</span>
              <select
                value={tarjetaJugadorId}
                onChange={(e) => setTarjetaJugadorId(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
              >
                {props.jugadores.map((jugador) => (
                  <option key={jugador.id} value={jugador.id}>
                    {jugador.nombre} - {jugador.equipoNombre}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex gap-3">
              <label className="block space-y-1 text-sm">
                <span className="font-semibold text-[var(--tinta)]">Tipo</span>
                <select
                  value={tarjetaTipo}
                  onChange={(e) => setTarjetaTipo(e.target.value as "AMARILLA" | "ROJA")}
                  className="rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
                >
                  <option value="AMARILLA">Amarilla</option>
                  <option value="ROJA">Roja</option>
                </select>
              </label>
              <label className="block space-y-1 text-sm">
                <span className="font-semibold text-[var(--tinta)]">Minuto</span>
                <input
                  type="number"
                  min={1}
                  max={130}
                  value={tarjetaMinuto}
                  onChange={(e) => setTarjetaMinuto(Number(e.target.value))}
                  className="w-24 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span className="font-semibold text-[var(--tinta)]">Cantidad</span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={tarjetaCantidad}
                  onChange={(e) => setTarjetaCantidad(Number(e.target.value))}
                  className="w-24 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
                />
              </label>
            </div>
            <button
              disabled={guardando || props.jugadores.length === 0}
              className="rounded-lg bg-[var(--azul)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              Guardar tarjeta
            </button>
          </form>
        </div>

        {mensaje ? <p className="mt-4 text-sm text-[var(--tinta-suave)]">{mensaje}</p> : null}

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="panel-tarjeta p-5">
            <h2 className="mb-2 text-lg font-bold text-[var(--tinta-oscura)]">Goles registrados</h2>
            <ul className="space-y-1 text-sm text-[var(--tinta)]">
              {props.goles.length === 0 ? <li>Sin goles</li> : null}
              {props.goles.map((gol) => (
                <li key={gol.id}>
                  min {gol.minuto ?? "-"} {gol.jugador.nombre} ({gol.jugador.equipo.nombre}) x{gol.cantidad}
                </li>
              ))}
            </ul>
          </section>

          <section className="panel-tarjeta p-5">
            <h2 className="mb-2 text-lg font-bold text-[var(--tinta-oscura)]">Tarjetas registradas</h2>
            <ul className="space-y-1 text-sm text-[var(--tinta)]">
              {props.tarjetas.length === 0 ? <li>Sin tarjetas</li> : null}
              {props.tarjetas.map((tarjeta) => (
                <li key={tarjeta.id}>
                  min {tarjeta.minuto ?? "-"} {tarjeta.jugador.nombre} ({tarjeta.jugador.equipo.nombre}) {tarjeta.tipo} x{tarjeta.cantidad}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
