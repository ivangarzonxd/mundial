import { prisma } from "@/lib/prisma";
import { BuscadorEquipos } from "@/app/equipos/_componentes/buscador-equipos";

export default async function EquiposPage() {
  const equipos = await prisma.equipo.findMany({
    where: {
      nombre: {
        not: "Por definir",
      },
    },
    include: {
      grupo: {
        select: {
          nombre: true,
        },
      },
    },
    orderBy: [{ grupoId: "asc" }, { nombre: "asc" }],
  });

  return (
    <main className="contenedor-ancho py-8">
      <h1 className="encabezado-pagina mb-2 text-3xl font-black">Equipos</h1>
      <p className="mb-6 text-sm text-[var(--tinta-suave)]">Busca y entra a la ficha de cada seleccion.</p>

      <BuscadorEquipos
        equipos={equipos.map((equipo) => ({
          id: equipo.id,
          nombre: equipo.nombre,
          codigoFifa: equipo.codigoFifa,
          grupo: equipo.grupo?.nombre ?? null,
        }))}
      />
    </main>
  );
}
