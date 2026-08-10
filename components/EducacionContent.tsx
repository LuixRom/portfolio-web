"use client";

import { GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

type EducacionContentProps = {
  images: Record<string, ReactNode>;
};

export default function EducacionContent({ images }: EducacionContentProps) {
  const { site } = useLanguage();

  return (
    <>
      <SectionTitle title={site.ui.secciones.educacion} />

      <div className="mt-5 space-y-8">
        {site.educacion.map((education) => (
          <article
            key={education.id}
            className="overflow-hidden rounded-xl border border-[#202838] bg-white/[0.015]"
          >
            {images[education.id]}

            <div className="relative border-l border-[#202838] px-5 py-5 pl-8">
              <span className="absolute -left-[7px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#8B5CF6] ring-4 ring-[#11151D]">
                <GraduationCap className="hidden" />
              </span>

              <p className="text-[11px] text-[#667085]">
                {education.periodo}
              </p>

              <h3 className="mt-1 text-sm font-semibold">
                {education.institucion}
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#9CA7B8]">
                {education.titulo}
              </p>

              {education.estado && (
                <p className="mt-1 text-[11px] text-[#A78BFA]">
                  {education.estado}
                </p>
              )}

              {education.detalle && (
                <p className="mt-2 text-[11px] leading-5 text-[#667085]">
                  {education.detalle}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
