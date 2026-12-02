
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: destinations, error } = await supabase
    .from("destinos")
    .select("*")
    .order("id");

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#1e2930]">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <a href="#inicio" className="text-2xl font-bold tracking-tight">
          Explore<span className="text-emerald-700">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#inicio" className="text-sm transition hover:text-emerald-700">Inicio</a>
          <a href="#destinos" className="text-sm transition hover:text-emerald-700">Destinos</a>
          <a href="#nosotros" className="text-sm transition hover:text-emerald-700">Nosotros</a>
        </div>

        <a href="#destinos" className="rounded-full bg-emerald-800 px-5 py-3 text-sm text-white transition hover:bg-emerald-900">
          Explorar
        </a>
      </nav>

      <section id="inicio" className="relative mx-4 overflow-hidden rounded-[28px] md:mx-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative flex min-h-[520px] flex-col justify-center px-8 py-20 text-white md:min-h-[620px] md:px-20">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-white/80">
            Descubre un país extraordinario
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
            El Salvador,<br />un destino por descubrir.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/90 md:text-lg">
            Naturaleza, cultura, aventura y lugares increíbles.
            Descubre todo lo que este pequeño país tiene para ofrecer.
          </p>
          <a href="#destinos" className="mt-9 w-fit rounded-full bg-white px-7 py-4 font-medium text-[#1e2930] transition hover:bg-emerald-100">
            Descubrir destinos →
          </a>
        </div>
      </section>

      <section id="destinos" className="px-6 py-20 md:px-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800">
              Explora El Salvador
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">Lugares que enamoran</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-gray-500">
            Desde playas impresionantes hasta pueblos llenos de historia.
            Encuentra tu próximo destino.
          </p>
        </div>

        {error ? (
          <p className="rounded-xl bg-red-100 p-5 text-red-700">
            No se pudieron cargar los destinos: {error.message}
          </p>
        ) : !destinations || destinations.length === 0 ? (
          <p className="text-gray-600">No hay destinos disponibles.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <article
                key={destination.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.imagen}
                    alt={destination.nombre}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-800">
                    {destination.categoria}
                  </span>
                </div>

                <div className="p-5">
                  <p className="mb-2 text-sm text-emerald-800">
                    {destination.ubicacion}
                  </p>
                  <h3 className="text-xl font-semibold">{destination.nombre}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {destination.descripcion}
                  </p>
                  <Link
                    href={`/destinos/${destination.slug}`}
                    className="mt-5 inline-block text-sm font-medium text-emerald-800 transition hover:text-emerald-950"
                  >
                    Explorar lugar <span>{index + 1} →</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="nosotros" className="bg-[#e9eee8] px-6 py-20 text-center md:px-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800">
          Nuestra esencia
        </p>
        <h2 className="mx-auto max-w-3xl text-3xl font-bold md:text-5xl">
          Un pequeño país.<br />Grandes experiencias.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-600">
          Explore El Salvador nace para mostrar la belleza de nuestro país,
          inspirar nuevas aventuras y descubrir lugares que merecen ser conocidos.
        </p>
      </section>

      <footer className="flex flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-16">
        <p className="text-lg font-bold">
          Explore<span className="text-emerald-700">.</span>
        </p>
        <p className="text-sm text-gray-500">Descubre El Salvador · 2026</p>
      </footer>
    </main>
  );
}
