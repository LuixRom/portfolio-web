import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

type GlitchAsciiImageProps = {
  src: string;
  asciiFile: string;
  alt: string;
  className?: string;
};

export default function GlitchAsciiImage({
  src,
  asciiFile,
  alt,
  className = "",
}: GlitchAsciiImageProps) {
  const asciiPath = path.join(
    process.cwd(),
    "content",
    "ascii",
    asciiFile,
  );

  const ascii = fs.readFileSync(asciiPath, "utf8");

  return (
    <div
      className={[
        "glitch-ascii group relative isolate",
        "flex w-full cursor-pointer justify-center overflow-hidden",
        className,
      ].join(" ")}
    >
      {/* Imagen original */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className={[
          "object-contain",
          "brightness-[1.05] contrast-[1.15] grayscale",
          "transition duration-500",
          "group-hover:opacity-20",
        ].join(" ")}
      />

      {/* Primera capa ASCII */}
      <pre
        aria-hidden="true"
        className={[
          "glitch-ascii-layer glitch-ascii-layer-one",
          "absolute inset-0 z-10",
          "m-0 flex items-center justify-center",
          "overflow-hidden whitespace-pre",
          "font-mono text-[3px] leading-[3px]",
          "text-white/80 mix-blend-screen",
          "opacity-0 transition-opacity duration-200",
          "group-hover:opacity-80",
        ].join(" ")}
      >
        {ascii}
      </pre>

      {/* Segunda capa ASCII */}
      <pre
        aria-hidden="true"
        className={[
          "glitch-ascii-layer glitch-ascii-layer-two",
          "absolute inset-0 z-20",
          "m-0 flex items-center justify-center",
          "overflow-hidden whitespace-pre",
          "font-mono text-[3px] leading-[3px]",
          "text-[#8B5CF6]/70 mix-blend-screen",
          "opacity-0 transition-opacity duration-200",
          "group-hover:opacity-70",
        ].join(" ")}
      >
        {ascii}
      </pre>

      {/* Brillo ambiental */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 z-30",
          "bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14),transparent_65%)]",
          "opacity-0 transition-opacity duration-300",
          "group-hover:opacity-100",
        ].join(" ")}
      />
    </div>
  );
}