"use client";

import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "./LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function Contacto() {
  const { site } = useLanguage();

  return (
    <section
      id="contacto"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6"
    >
      <SectionTitle
        title={site.ui.secciones.contacto}
        description={site.ui.secciones.contactoDescripcion}
      />

      <div className="mt-5 space-y-3 text-sm text-[#9CA7B8]">
        <a
          href={`mailto:${site.contacto.email}`}
          className="flex items-center gap-3 transition hover:text-[#F5F7FA]"
        >
          <Mail className="h-4 w-4 text-[#A78BFA]" />
          <span className="truncate">{site.contacto.email}</span>
        </a>

        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-[#A78BFA]" />
          {site.contacto.ubicacion}
        </div>
      </div>

      <a
        href={`mailto:${site.contacto.email}`}
        className="mt-6 flex items-center justify-between rounded-xl border border-[#202838] bg-[#8B5CF6]/5 p-4 transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10"
      >
        <div>
          <p className="text-xs font-medium text-[#A78BFA]">
            {site.ui.contacto.enviarMensaje}
          </p>
          <p className="mt-1 text-[11px] text-[#667085]">
            {site.ui.contacto.tiempoRespuesta}
          </p>
        </div>

        <Send className="h-5 w-5 text-[#A78BFA]" />
      </a>

      <div className="mt-5 flex gap-2">
        <ContactIcon href={site.redes.github} label={site.ui.contacto.github}>
          <FaGithub className="h-4 w-4" />
        </ContactIcon>

        <ContactIcon
          href={site.redes.linkedin}
          label={site.ui.contacto.linkedin}
        >
          <FaLinkedin className="h-4 w-4" />
        </ContactIcon>

        <ContactIcon
          href={`mailto:${site.contacto.email}`}
          label={site.ui.contacto.correo}
        >
          <Mail className="h-4 w-4" />
        </ContactIcon>
      </div>
    </section>
  );
}

type ContactIconProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

function ContactIcon({ href, label, children }: ContactIconProps) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#202838] text-[#9CA7B8] transition hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 hover:text-[#A78BFA]"
    >
      {children}
    </a>
  );
}