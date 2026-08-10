"use client";

import { ArrowRight, Download, Sparkles } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { site } = useLanguage();

  return (
    <section
      id="inicio"
      className="portfolio-panel soft-glow relative scroll-mt-6 overflow-hidden rounded-2xl"
    >
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-3xl"
      />

      <div className="relative grid min-h-[430px] gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          {site.perfil.disponible && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" />
              {site.perfil.disponible_texto}
            </div>
          )}

          <p className="mt-6 text-sm text-[#9CA7B8]">{site.hero.saludo}</p>

          <h1 className="mt-2 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
            {site.hero.nombre}
            <br />
            <span className="text-gradient">{site.hero.apellido}</span>
          </h1>

          <p className="mt-5 text-base font-semibold text-[#F5F7FA]">
            {site.hero.subtitulo}
          </p>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#9CA7B8] sm:text-base">
            {site.hero.descripcion}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(139,92,246,0.2)] transition hover:bg-[#A78BFA]"
            >
              {site.hero.cta_primario}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="/cv-es.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[#202838] bg-white/[0.02] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/5"
            >
              <Download className="h-4 w-4" />
              {site.ui.hero.cvEspanol}
            </a>

            <a
              href="/cv-en.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[#202838] bg-white/[0.02] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/5"
            >
              <Download className="h-4 w-4" />
              {site.ui.hero.cvIngles}
            </a>
          </div>
        </div>

        <div className="relative hidden min-h-100 lg:block">
          <Image
            src="/hero-workspace-cutout.webp"
            alt="Espacio de trabajo con monitor y tecnologías de desarrollo"
            fill
            priority
            sizes="(min-width: 1024px) 38vw, 0px"
            className="object-contain"
          />
          <div aria-hidden="true" className="hero-current-sweep absolute inset-0" />
        </div>
      </div>

      <div className="relative grid border-t border-[#202838] sm:grid-cols-2 xl:grid-cols-4">
        {site.stats.map((stat) => (
          <div
            key={stat.etiqueta}
            className="border-b border-[#202838] px-6 py-5 last:border-b-0 sm:border-r sm:last:border-r-0 xl:border-b-0"
          >
            <p className="text-2xl font-semibold">{stat.valor}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#667085]">
              {stat.etiqueta}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}