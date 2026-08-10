"use client";

import { FaAws } from "react-icons/fa";
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

const technologyIcons: Record<string, React.ElementType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  PostgreSQL: SiPostgresql,
  AWS: FaAws,
  Docker: SiDocker,
  Git: SiGit,
  "Tailwind CSS": SiTailwindcss,
  Tailwind: SiTailwindcss,
  FastAPI: SiFastapi,
};

export default function TechStack() {
  const { site } = useLanguage();

  return (
    <section
      id="tech-stack"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6"
    >
      <SectionTitle title={site.ui.secciones.techStack} />

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
        {site.tech_stack.slice(0, 12).map((technology, index) => {
          const Icon = technologyIcons[technology.nombre];

          return (
            <div
              key={technology.nombre}
              className="group flex min-h-24 flex-col items-center justify-center rounded-lg border border-[#202838] bg-white/[0.02] p-3 text-center transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/5"
            >
              <div
                className="tech-icon-pulse flex h-9 w-9 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-xl text-[#A78BFA] transition group-hover:scale-105"
                style={{ "--pulse-delay": `${index * 0.35}s` } as React.CSSProperties}
              >
                {Icon ? (
                  <Icon aria-hidden="true" />
                ) : (
                  <span className="text-sm font-semibold">
                    {technology.nombre.charAt(0)}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs font-medium">{technology.nombre}</p>

              <p className="mt-1 text-[10px] text-[#667085]">
                {technology.proyectos}{" "}
                {technology.proyectos === 1
                  ? site.ui.techStack.proyecto
                  : site.ui.techStack.proyectos}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}