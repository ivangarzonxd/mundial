"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type Props = {
  partidoId: number;
  golesLocal: number;
  golesVisitante: number;
  estado: "PENDIENTE" | "EN_JUEGO" | "FINALIZADO";
  compacto?: boolean;
};

export function EditorResultado({
  partidoId,
  golesLocal,
  golesVisitante,
  estado,
  compacto = false,
}: Props) {
  const router = useRouter();
  const [valorLocal, setValorLocal] = useState(golesLocal);
  const [valorVisitante, setValorVisitante] = useState(golesVisitante);
  const [valorEstado, setValorEstado] = useState(estado);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setGuardando(true);
    setMensaje(null);

    const respuesta = await fetch(`/api/partidos/${partidoId}/resultado`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        golesLocal: valorLocal,
        golesVisitante: valorVisitante,
        estado: valorEstado,
      }),
    });

    if (!respuesta.ok) {
      const data = await respuesta.json().catch(() => null);
      setMensaje(data?.mensaje || "No se pudo guardar");
      setGuardando(false);
      return;
    }

    setMensaje("Marcador actualizado");
    setGuardando(false);
    router.refresh();
  }

  return (
    <form onSubmit={guardar} className={compacto ? "flex flex-wrap items-end gap-3" : "panel-tarjeta space-y-3 p-5"}>
      {!compacto ? <h2 className="text-lg font-bold text-[var(--tinta-oscura)]">Resultado</h2> : null}

      <label className="space-y-1 text-sm">
        <span className="font-semibold text-[var(--tinta)]">Local</span>
        <input
          type="number"
          min={0}
          value={valorLocal}
          onChange={(e) => setValorLocal(Number(e.target.value))}
          className="w-20 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
        />
      </label>

      <label className="space-y-1 text-sm">
        <span className="font-semibold text-[var(--tinta)]">Visitante</span>
        <input
          type="number"
          min={0}
          value={valorVisitante}
          onChange={(e) => setValorVisitante(Number(e.target.value))}
          className="w-20 rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
        />
      </label>

      <label className="space-y-1 text-sm">
        <span className="font-semibold text-[var(--tinta)]">Estado</span>
        <select
          value={valorEstado}
          onChange={(e) => setValorEstado(e.target.value as Props["estado"])}
          className="rounded-lg border border-[var(--azul)]/25 bg-white px-2 py-1 text-[var(--tinta-oscura)]"
        >
          <option value="PENDIENTE">Pendiente</option>
          <option value="EN_JUEGO">En juego</option>
          <option value="FINALIZADO">Finalizado</option>
        </select>
      </label>

      <button
        disabled={guardando}
        className="rounded-lg bg-[var(--azul)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {guardando ? "Guardando..." : "Guardar"}
      </button>

      {mensaje ? <p className="text-sm text-[var(--tinta-suave)]">{mensaje}</p> : null}
    </form>
  );
}
