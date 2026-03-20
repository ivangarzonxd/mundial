import { TablaClasificacionesGrupos } from "@/app/grupos/_componentes/tabla-clasificaciones-grupos";

export default function GruposPage() {
  return (
    <main className="contenedor-ancho py-8">
      <h1 className="encabezado-pagina mb-2 text-3xl font-black">Tabla por grupos</h1>
      <p className="mb-6 text-sm text-[var(--tinta-suave)]">Clasificacion completa con criterios de desempate FIFA y lectura optimizada.</p>
      <TablaClasificacionesGrupos />
    </main>
  );
}
