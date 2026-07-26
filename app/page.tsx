import site from "@/content/site.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-black text-neutral-100 px-6 py-20">
      <section className="max-w-3xl mx-auto">
        <p className="text-neutral-400">{site.hero.saludo}</p>
        <h1 className="text-5xl font-bold tracking-tight mt-1">
          {site.hero.nombre}{" "}
          <span className="text-blue-500">{site.hero.apellido}</span>
        </h1>
        <p className="mt-3 text-lg text-neutral-400">{site.hero.subtitulo}</p>
        <p className="mt-2 text-neutral-500">{site.hero.descripcion}</p>

        <div className="mt-8 flex gap-6">
          {site.stats.map((s) => (
            <div key={s.etiqueta}>
              <div className="text-2xl font-bold">{s.valor}</div>
              <div className="text-xs text-neutral-500">{s.etiqueta}</div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-neutral-500">
          {site.proyectos.length} proyectos · {site.certificaciones.length} certificaciones · Contacto: {site.contacto.email}
        </p>
      </section>
    </main>
  );
}