import site from "@/content/site.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-800 to-black text-neutral-100 px-6 py-20">
      <section className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold tracking-tight">{site.hero.titulo}</h1>
        <p className="mt-3 text-lg text-neutral-400">{site.hero.subtitulo}</p>

        <p className="mt-10 leading-relaxed text-neutral-300">
          {site.secciones.presentacion}
        </p>

        <p className="mt-10 text-sm text-neutral-500">
          Contacto: {site.secciones.contacto}
        </p>
      </section>
    </main>
  );
}