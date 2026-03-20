export default function LoadingCalendario() {
  return (
    <main className="contenedor-ancho py-8">
      <div className="mb-6 h-8 w-64 animate-pulse rounded bg-black/10" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="panel-tarjeta h-36 animate-pulse" />
        ))}
      </div>
    </main>
  );
}
