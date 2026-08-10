"use client";

import {
  Award,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  GraduationCap,
  Home,
  Languages,
  Mail,
  MapPin,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "./LanguageProvider";

const navigation = [
  { key: "inicio", href: "#inicio", icon: Home },
  { key: "sobreMi", href: "#sobre-mi", icon: UserRound },
  { key: "proyectos", href: "#proyectos", icon: FolderKanban },
  { key: "experiencia", href: "#experiencia", icon: BriefcaseBusiness },
  { key: "educacion", href: "#educacion", icon: GraduationCap },
  { key: "techStack", href: "#tech-stack", icon: Code2 },
  { key: "certificaciones", href: "#certificaciones", icon: Award },
  { key: "contacto", href: "#contacto", icon: Mail },
] as const;

export default function Sidebar() {
  const { site, locale, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Sidebar de escritorio */}
      <aside className="portfolio-panel fixed inset-y-4 left-4 z-40 hidden w-62 flex-col overflow-hidden rounded-2xl lg:flex">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <a
              href="#inicio"
              className="font-mono text-xl font-bold tracking-tight text-[#A78BFA]"
            >
              &gt;_LR
            </a>

            <LanguageToggle locale={locale} onToggle={toggleLocale} />
          </div>

          <div className="mt-7 flex flex-col items-center text-center">
            <div className="avatar-flip-wrap h-24 w-24">
              <div className="avatar-flip relative h-24 w-24 overflow-hidden rounded-full border border-[#8B5CF6]/60 bg-[#151A24] p-1 shadow-[0_0_35px_rgba(139,92,246,0.2)]">
                <Image
                  src="/perfil.webp"
                  alt={`Fotografía de ${site.perfil.nombre}`}
                  fill
                  priority
                  sizes="96px"
                  className="object-cover object-[50%_22%]"
                />
              </div>
            </div>

            <h2 className="mt-4 max-w-[190px] font-semibold leading-snug">
              {site.perfil.nombre}
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#9CA7B8]">
              {site.perfil.rol}
            </p>
          </div>

          <nav aria-label={site.ui.nav.principal} className="mt-6 space-y-1">
            {navigation.map(({ key, href, icon: Icon }, index) => (
              <a
                key={href}
                href={href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  index === 0
                    ? "border-l-2 border-[#8B5CF6] bg-[#8B5CF6]/10 text-[#A78BFA]"
                    : "border-l-2 border-transparent text-[#9CA7B8] hover:bg-white/[0.035] hover:text-white"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 transition group-hover:text-[#A78BFA]"
                />
                {site.ui.nav[key]}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-5">
          {site.perfil.disponible && (
            <div className="mb-4 text-xs text-[#9CA7B8]">
              <div className="flex items-center gap-2 font-mono text-[#A78BFA]">
                <span>&gt; {site.ui.menu.status}</span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              </div>

              <p className="mt-2 leading-5">{site.perfil.disponible_texto}</p>
            </div>
          )}

          <div className="rounded-xl border border-[#202838] bg-white/[0.02] p-3">
            <div className="flex items-center gap-2 text-xs text-[#F5F7FA]">
              <MapPin className="h-4 w-4 text-[#A78BFA]" />
              {site.perfil.ubicacion}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <SocialLink href={site.redes.github} label={site.ui.contacto.github}>
              <FaGithub className="h-4 w-4" />
            </SocialLink>

            <SocialLink
              href={site.redes.linkedin}
              label={site.ui.contacto.linkedin}
            >
              <FaLinkedin className="h-4 w-4" />
            </SocialLink>

            <SocialLink href={site.redes.email} label={site.ui.contacto.correo}>
              <Mail className="h-4 w-4" />
            </SocialLink>
          </div>
        </div>
      </aside>

      {/* Barra superior móvil / tablet */}
      <header className="portfolio-panel fixed inset-x-4 top-4 z-50 flex items-center justify-between rounded-2xl px-4 py-3 lg:hidden">
        <a
          href="#inicio"
          className="font-mono text-lg font-bold tracking-tight text-[#A78BFA]"
        >
          &gt;_LR
        </a>

        <div className="flex items-center gap-2">
          <LanguageToggle locale={locale} onToggle={toggleLocale} />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? site.ui.menu.cerrar : site.ui.menu.abrir}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#202838] text-[#9CA7B8] transition hover:border-[#8B5CF6]/50 hover:text-white"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Menú desplegable móvil / tablet */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <div className="portfolio-panel absolute inset-x-4 top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl p-5">
            <div className="flex items-center gap-3 border-b border-[#202838] pb-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#8B5CF6]/60 bg-[#151A24] p-0.5">
                <Image
                  src="/perfil.webp"
                  alt={`Fotografía de ${site.perfil.nombre}`}
                  fill
                  sizes="48px"
                  className="rounded-full object-cover object-[50%_22%]"
                />
              </div>

              <div>
                <p className="text-sm font-semibold leading-snug">
                  {site.perfil.nombre}
                </p>
                <p className="text-xs text-[#9CA7B8]">{site.perfil.rol}</p>
              </div>
            </div>

            <nav
              aria-label={site.ui.nav.principal}
              className="mt-4 space-y-1"
            >
              {navigation.map(({ key, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3 rounded-lg border-l-2 border-transparent px-3 py-2.5 text-sm text-[#9CA7B8] transition hover:bg-white/[0.035] hover:text-white"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 transition group-hover:text-[#A78BFA]"
                  />
                  {site.ui.nav[key]}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-[#202838] pt-4">
              <div className="flex items-center gap-2 text-xs text-[#9CA7B8]">
                <MapPin className="h-4 w-4 text-[#A78BFA]" />
                {site.perfil.ubicacion}
              </div>

              <div className="flex gap-2">
                <SocialLink href={site.redes.github} label={site.ui.contacto.github}>
                  <FaGithub className="h-4 w-4" />
                </SocialLink>

                <SocialLink
                  href={site.redes.linkedin}
                  label={site.ui.contacto.linkedin}
                >
                  <FaLinkedin className="h-4 w-4" />
                </SocialLink>

                <SocialLink href={site.redes.email} label={site.ui.contacto.correo}>
                  <Mail className="h-4 w-4" />
                </SocialLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

type SocialLinkProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

function SocialLink({ href, label, children }: SocialLinkProps) {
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

type LanguageToggleProps = {
  locale: "es" | "en";
  onToggle: () => void;
};

function LanguageToggle({ locale, onToggle }: LanguageToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        locale === "es" ? "Switch to English" : "Cambiar a español"
      }
      className="flex h-8 items-center gap-1.5 rounded-lg border border-[#202838] px-2.5 text-xs font-semibold text-[#9CA7B8] transition hover:border-[#8B5CF6]/50 hover:text-white"
    >
      <Languages className="h-3.5 w-3.5" />
      {locale === "es" ? "EN" : "ES"}
    </button>
  );
}