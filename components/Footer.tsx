"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { site } = useLanguage();

  return (
    <footer className="mt-6 flex flex-col gap-2 border-t border-[#202838] py-6 text-xs text-[#667085] sm:flex-row sm:items-center sm:justify-between">
      <p>{site.ui.footer.copyright}</p>
      <p>{site.ui.footer.construido}</p>
    </footer>
  );
}
