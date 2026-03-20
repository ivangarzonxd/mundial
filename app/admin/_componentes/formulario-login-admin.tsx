"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export function FormularioLoginAdmin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const destino = searchParams.get("next") || "/admin/partidos";

  const [usuario, setUsuario] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCargando(true);
    setError(null);

    const resultado = await signIn("credentials", {
      redirect: false,
      usuario,
      password,
      callbackUrl: destino,
    });

    if (!resultado || resultado.error) {
      setError("Credenciales invalidas");
      setCargando(false);
      return;
    }

    router.push(destino);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="panel-tarjeta w-full max-w-md space-y-4 p-6">
      <h1 className="text-xl font-bold text-[var(--tinta-oscura)]">Acceso admin</h1>
      <p className="text-sm text-[var(--tinta-suave)]">Inicia sesion para editar marcadores y eventos.</p>

      <label className="block space-y-1 text-sm">
        <span className="font-semibold text-[var(--tinta)]">Usuario</span>
        <input
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="w-full rounded-lg border border-[var(--azul)]/25 bg-white px-3 py-2 text-[var(--tinta-oscura)] outline-none focus:border-[var(--azul)]/50"
        />
      </label>

      <label className="block space-y-1 text-sm">
        <span className="font-semibold text-[var(--tinta)]">Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-[var(--azul)]/25 bg-white px-3 py-2 text-[var(--tinta-oscura)] outline-none focus:border-[var(--azul)]/50"
        />
      </label>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button
        disabled={cargando}
        className="w-full rounded-lg bg-[var(--azul)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {cargando ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
