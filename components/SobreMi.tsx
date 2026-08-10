"use client";

import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function SobreMi() {
  const { site } = useLanguage();

  return (
    <section
      id="sobre-mi"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6 md:p-8"
    >
      <SectionTitle title={site.ui.secciones.sobreMi} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="space-y-4">
            {site.sobre_mi.parrafos.map((parrafo) => (
              <p
                key={parrafo}
                className="max-w-3xl text-sm leading-7 text-[#9CA7B8]"
              >
                {parrafo}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {site.sobre_mi.cualidades.map((cualidad) => (
              <span
                key={cualidad}
                className="rounded-md border border-[#202838] bg-white/[0.025] px-3 py-2 text-xs text-[#9CA7B8]"
              >
                {cualidad}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#202838] bg-[#0C0F15]">
          <div className="flex items-center gap-2 border-b border-[#202838] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>

          <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 sm:text-sm">
            <code>
              <span className="text-[#B47AFF]">const</span>{" "}
              <span className="text-[#5B9DFF]">developer</span> = {"{"}
              {"\n"} {"  "}name:{" "}
              <span className="text-emerald-400">&quot;Luis Anthony&quot;</span>,
              {"\n"} {"  "}focus: [
              <span className="text-emerald-400">&quot;AI&quot;</span>,{" "}
              <span className="text-emerald-400">&quot;Full Stack&quot;</span>],
              {"\n"} {"  "}tools: [
              <span className="text-emerald-400">&quot;React&quot;</span>,{" "}
              <span className="text-emerald-400">&quot;Python&quot;</span>],
              {"\n"} {"  "}mindset:{" "}
              <span className="text-emerald-400">
                &quot;Always building&quot;
              </span>
              ,{"\n"}
              {"}"};
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}