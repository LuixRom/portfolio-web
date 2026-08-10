"use client";

import { MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function Experiencia() {
  const { site } = useLanguage();

  return (
    <section
      id="experiencia"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6 md:p-8"
    >
      <SectionTitle title={site.ui.secciones.experiencia} />

      <div className="relative mt-7 space-y-8 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-[#202838]">
        {site.experiencia.map((experience) => (
          <article
            key={`${experience.puesto}-${experience.empresa}`}
            className="relative pl-8"
          >
            <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full bg-[#8B5CF6] ring-4 ring-[#11151D] shadow-[0_0_18px_rgba(139,92,246,0.5)]" />

            <p className="text-xs font-medium text-[#A78BFA]">
              {experience.periodo}
            </p>

            <h3 className="mt-2 text-sm font-semibold sm:text-base">
              {experience.puesto}

              <span className="font-normal text-[#667085]">
                {" "}
                · {experience.empresa}
              </span>
            </h3>

            {experience.modalidad && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#667085]">
                <MapPin className="h-3 w-3" />
                {experience.modalidad}
              </p>
            )}

            <p className="mt-3 text-sm leading-6 text-[#9CA7B8]">
              {experience.descripcion}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {experience.tecnologias.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md bg-[#151A24] px-2.5 py-1 text-[11px] text-[#9CA7B8]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}