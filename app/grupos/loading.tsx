export default function LoadingGrupos() {
  return (
    <main className="contenedor-ancho py-8">
      <div className="mb-6 h-8 w-56 animate-pulse rounded bg-black/10" />
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="panel-tarjeta h-64 animate-pulse" />
        ))}
      </div>
    </main>
  );
}
