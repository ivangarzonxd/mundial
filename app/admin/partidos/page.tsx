import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { opcionesAuth, esSesionAdmin } from "@/lib/autenticacion";
import { prisma } from "@/lib/prisma";
import { BarraAdmin } from "@/app/admin/_componentes/barra-admin";
import { TablaPartidosAdmin } from "@/app/admin/_componentes/tabla-partidos-admin";

export default async function AdminPartidosPage() {
  const sesion = await getServerSession(opcionesAuth);
  const usuarioAdmin = process.env.ADMIN_USUARIO ?? "admin";

  if (!esSesionAdmin(sesion?.user?.email ?? null, usuarioAdmin)) {
    redirect("/admin/login?next=/admin/partidos");
  }

  const partidos = await prisma.partido.findMany({
    include: {
      grupo: { select: { nombre: true } },
      equipoLocal: { select: { nombre: true } },
      equipoVisitante: { select: { nombre: true } },
    },
    orderBy: [{ numeroOficial: "asc" }, { id: "asc" }],
  });

  return (
    <main className="min-h-screen">
      <BarraAdmin />
      <section className="contenedor-ancho py-6">
        <h1 className="encabezado-pagina mb-3 text-3xl font-black">Partidos</h1>
        <p className="mb-6 text-sm text-[var(--tinta-suave)]">
          Actualiza marcador y estado rapidamente. Fecha, hora y estadio se omiten en este panel.
        </p>
        <TablaPartidosAdmin partidos={partidos} />
      </section>
    </main>
  );
}
