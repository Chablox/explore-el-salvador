
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f7f4]">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-800 border-t-transparent"></div>
        <p className="mt-5 text-lg font-semibold text-[#1e2930]">
          Cargando destino...
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Estamos preparando tu próxima aventura.
        </p>
      </div>
    </main>
  );
}
