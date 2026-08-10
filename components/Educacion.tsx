import GlitchAsciiImage from "./GlitchAsciiImage";
import EducacionContent from "./EducacionContent";

const educationMedia: Record<
  string,
  {
    src: string;
    asciiFile: string;
    alt: string;
  }
> = {
  utec: {
    src: "/education/utec.webp",
    asciiFile: "utec.txt",
    alt: "Edificio de la Universidad de Ingeniería y Tecnología",
  },

  colegio: {
    src: "/education/alfredo-rebaza.png",
    asciiFile: "alfredo-rebaza.txt",
    alt: "Escudo de la institución educativa Alfredo Rebaza Acosta",
  },
};

export default function Educacion() {
  const images: Record<string, React.ReactNode> = {};

  for (const [id, media] of Object.entries(educationMedia)) {
    images[id] = (
      <GlitchAsciiImage
        src={media.src}
        asciiFile={media.asciiFile}
        alt={media.alt}
        className="h-[220px]"
      />
    );
  }

  return (
    <section
      id="educacion"
      className="portfolio-panel scroll-mt-6 rounded-2xl p-6"
    >
      <EducacionContent images={images} />
    </section>
  );
}
