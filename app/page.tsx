import Certificaciones from "@/components/Certificaciones";
import Contacto from "@/components/Contacto";
import Educacion from "@/components/Educacion";
import Experiencia from "@/components/Experiencia";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Proyectos from "@/components/Proyectos";
import Sidebar from "@/components/Sidebar";
import SobreMi from "@/components/SobreMi";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090B10] text-[#F5F7FA]">
      <div
        aria-hidden="true"
        className="portfolio-grid pointer-events-none fixed inset-0 opacity-70"
      />

      <Sidebar />

      <main className="relative min-w-0 pt-20 lg:ml-[280px] lg:pt-0">
        <div className="mx-auto w-full max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
          <div className="space-y-4">
            <Hero />
            <SobreMi />
            <Proyectos />

            {/* Fila 1 */}
            <div className="grid items-stretch gap-4 xl:grid-cols-[1.35fr_0.65fr]">
              <Experiencia />
              <TechStack />
            </div>

            {/* Fila 2 */}
            <div className="grid items-stretch gap-4 xl:grid-cols-[1.35fr_0.65fr]">
              <Educacion />
              <Certificaciones />
            </div>

            {/* Fila 3 */}
            <Contacto />
          </div>

          <Footer />
        </div>
      </main>
    </div>
  );
}