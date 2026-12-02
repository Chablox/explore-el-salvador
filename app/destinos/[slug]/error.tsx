
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f7f4] px-6">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold text-[#1e2930]">
          ¡Ups! Algo salió mal.
        </h1>
        <p className="mt-4 text-gray-600">
          No pudimos cargar este destino. Intenta nuevamente.
        </p>
        <button
          onClick={() => reset()}
          className="mt-7 rounded-full bg-emerald-800 px-7 py-3 text-white hover:bg-emerald-900"
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
