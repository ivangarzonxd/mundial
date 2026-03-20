export default function LoadingGoleadores() {
  return (
    <main className="contenedor-ancho py-8">
      <div className="mb-6 h-8 w-56 animate-pulse rounded bg-black/10" />
      <div className="panel-tarjeta space-y-3 p-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="h-12 animate-pulse rounded-lg bg-black/5" />
        ))}
      </div>
    </main>
  );
}
