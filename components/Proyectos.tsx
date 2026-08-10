"use client";

import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

// Claves por URL de repo (estable entre idiomas, a diferencia del nombre traducido).
const projectImages: Record<string, string> = {
  "https://github.com/Bioactiva-Development/Front-Bioactiva":
    "/projects/bioactiva.png",
  "https://github.com/LuixRom/market-exchange": "/projects/catalogo.png",
  "https://github.com/LuixRom/bd2-proyecto2": "/projects/bd2.png",
  "https://github.com/lauranagamine1/bd2-proyecto1": "/projects/mini-dbms.webp",
  "https://github.com/LuixRom/portfolio-orchestrator":
    "/projects/portfolio-agent.webp",
};

export default function Proyectos() {
  const { site } = useLanguage();

  return (
    <section
      id="proyectos"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6 md:p-8"
    >
      <SectionTitle
        title={site.ui.secciones.proyectos}
        action={
          <a
            href={site.redes.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-[#A78BFA] transition hover:text-[#E879F9]"
          >
            {site.ui.proyectos.verTodos}
          </a>
        }
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.proyectos
          .filter((project) => project.destacado)
          .slice(0, 3)
          .map((project) => (
            <article
              key={project.repo || project.nombre}
              className="group overflow-hidden rounded-xl border border-[#202838] bg-white/[0.02] transition duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/[0.035]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[#202838] bg-[#0C0F15]">
                {projectImages[project.repo] ? (
                  <Image
                    src={projectImages[project.repo]}
                    alt={`${site.ui.proyectos.vistaPreviaDe} ${project.nombre}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.13),transparent_65%)] text-xs text-[#667085]">
                    {site.ui.proyectos.vistaPrevia}
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-[#F5F7FA]">
                  {project.nombre}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#9CA7B8]">
                  {project.descripcion}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-[#151A24] px-2.5 py-1 text-[11px] text-[#9CA7B8]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${site.ui.proyectos.repositorioDe} ${project.nombre}`}
                      className="inline-flex items-center gap-1.5 text-xs text-[#667085] transition hover:text-[#F5F7FA]"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      {site.ui.proyectos.codigo}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}