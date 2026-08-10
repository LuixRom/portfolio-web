"use client";

import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function Certificaciones() {
  const { site } = useLanguage();

  return (
    <section
      id="certificaciones"
      className="portfolio-panel rounded-2xl p-6 scroll-mt-6"
    >
      <SectionTitle title={site.ui.secciones.certificaciones} />

      <div className="mt-5 space-y-3">
        {site.certificaciones.map((certificacion, index) => {
          const CardTag = certificacion.url ? "a" : "article";
          const linkProps = certificacion.url
            ? {
                href: certificacion.url,
                target: "_blank",
                rel: "noreferrer",
              }
            : {};

          return (
            <CardTag
              key={certificacion.nombre}
              {...linkProps}
              className={`group block rounded-xl border border-[#202838] bg-[#11151D]/70 p-4 transition-all duration-300 hover:border-[#8B5CF6]/40 hover:bg-[#151A24] ${
                certificacion.url ? "cursor-pointer" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <div
                    className="cert-icon-pulse flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B5CF6]/10"
                    style={{ "--pulse-delay": `${index * 0.6}s` } as React.CSSProperties}
                  >
                    <Award
                      size={20}
                      className="text-[#A78BFA]"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold leading-5">
                      {certificacion.nombre}
                    </h3>

                    <p className="mt-1 text-xs text-[#9CA7B8]">
                      {certificacion.emisor}
                    </p>
                  </div>
                </div>

                {certificacion.url && (
                  <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#667085] transition-colors group-hover:text-[#A78BFA]">
                    {site.ui.certificaciones.verCertificado}
                    <ExternalLink size={14} />
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-400">
                  <BadgeCheck size={12} />
                  {site.ui.certificaciones.verificado}
                </span>

                <span className="text-[11px] text-[#667085]">
                  {certificacion.anio}
                  {certificacion.detalle ? ` · ${certificacion.detalle}` : ""}
                </span>
              </div>
            </CardTag>
          );
        })}
      </div>
    </section>
  );
}