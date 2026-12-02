
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: destino, error } = await supabase
    .from("destinos")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !destino) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#1e2930]">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold">
          Explore<span className="text-emerald-700">.</span>
        </Link>
        <Link href="/#destinos" className="text-sm font-medium text-emerald-800">
          ← Volver a destinos
        </Link>
      </nav>

      <section className="mx-4 overflow-hidden rounded-[28px] bg-white shadow-lg md:mx-10">
        <img
          src={destino.imagen}
          alt={destino.nombre}
          className="h-[350px] w-full object-cover md:h-[500px]"
        />

        <div className="mx-auto max-w-4xl px-6 py-12 md:px-12">
          <p className="font-semibold uppercase tracking-widest text-emerald-800">
            {destino.categoria}
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            {destino.nombre}
          </h1>

          <p className="mt-4 text-gray-500">
            Ubicación: {destino.ubicacion}
          </p>

          <p className="mt-8 text-lg leading-8 text-gray-700">
            {destino.descripcion}
          </p>

          <Link
            href="/#destinos"
            className="mt-10 inline-block rounded-full bg-emerald-800 px-7 py-3 text-white transition hover:bg-emerald-900"
          >
            Volver a explorar
          </Link>
        </div>
      </section>

      <footer className="mt-12 py-8 text-center text-sm text-gray-500">
        Explore El Salvador © 2026
      </footer>
    </main>
  );
}
