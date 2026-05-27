import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import BackgroundParticles from "./components/BackgroundParticles";
import HeroSection from "./components/HeroSection";
import SectionEasyLearning from "./components/SectionEasyLearning";
import SectionEvolving from "./components/SectionEvolving";
import SectionCreative from "./components/SectionCreative";
import SectionTechAbility from "./components/SectionTechAbility";
import SectionTubete from "./components/SectionTubete";
import { ChevronUp, ChevronDown, Award, Presentation } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero-section");
  const [scrollY, setScrollY] = useState(0);

  // Monitor Scroll for Go-To-Top indicator state
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track currently active section in viewport using Intersection Observer
  useEffect(() => {
    const sections = [
      "hero-section",
      "easy-learning-section",
      "evolving-section",
      "creative-section",
      "tech-ability-section",
      "tubete-section",
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // Trigger when active element occupies center
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const sectionsList = [
    { id: "hero-section", label: "Início" },
    { id: "easy-learning-section", label: "01. Aprendizado" },
    { id: "evolving-section", label: "02. Evolução" },
    { id: "creative-section", label: "03. Criativo" },
    { id: "tech-ability-section", label: "04. Facilidade" },
    { id: "tubete-section", label: "05. Tubete" },
  ];

  const currentSlideIndex = sectionsList.findIndex((sec) => sec.id === activeSection);

  const handleNextSlide = () => {
    if (currentSlideIndex < sectionsList.length - 1) {
      handleScrollTo(sectionsList[currentSlideIndex + 1].id);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      handleScrollTo(sectionsList[currentSlideIndex - 1].id);
    }
  };

  return (
    <div className="relative min-h-screen text-zinc-100 bg-black overflow-x-hidden font-sans">
      {/* 1. Dynamic Interactive Background Elements */}
      <BackgroundParticles />

      {/* 2. Top Minimalist Presentation Indicator */}
      <div className="fixed top-6 left-6 z-40 flex items-center gap-2 bg-zinc-950/40 p-2 px-3 rounded-full border border-zinc-900/50 backdrop-blur-md select-none">
        <Presentation className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
          Apresentação de Contratação
        </span>
      </div>

      {/* 3. Floating Sidebar Anchor Indicators (Present in desktop/mobile with premium minimal design) */}
      <div className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3 bg-zinc-950/40 p-2 md:p-3 py-4 rounded-full border border-zinc-900/60 backdrop-blur-sm select-none">
        {sectionsList.map((sec, idx) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => handleScrollTo(sec.id)}
              className="group relative flex items-center justify-center cursor-pointer p-1"
              title={sec.label}
            >
              {/* Sidebar dots */}
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-400 to-purple-500 scale-125 shadow-md shadow-indigo-500/40"
                    : "bg-zinc-700 hover:bg-zinc-400"
                }`}
              />
              
              {/* Hover Tooltip - Hidden on small screens to prevent overlap */}
              <span className="absolute right-8 scale-x-0 group-hover:scale-x-100 origin-right transition-transform px-2.5 py-1 text-[10px] font-mono whitespace-nowrap rounded bg-zinc-900 border border-zinc-800 text-zinc-300 hidden md:block">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Active Slide Presenter Controls (Bottom Left corner) */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-4 bg-zinc-950/50 p-2 px-4 rounded-xl border border-zinc-900/60 backdrop-blur-md select-none">
        <span className="text-[11px] font-mono text-zinc-400">
          Slide <strong className="text-white">0{currentSlideIndex + 1}</strong> / 0{sectionsList.length}
        </span>
        <div className="h-4 w-[1px] bg-zinc-800" />
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrevSlide}
            disabled={currentSlideIndex === 0}
            className="p-1 hover:bg-zinc-900 rounded text-zinc-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="Slide Anterior"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextSlide}
            disabled={currentSlideIndex === sectionsList.length - 1}
            className="p-1 hover:bg-zinc-900 rounded text-zinc-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="Próximo Slide"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. Page layout content streams */}
      <main id="app-main-content" className="relative z-10 w-full">
        {/* Section Hero */}
        <HeroSection onExploreClick={() => handleScrollTo("easy-learning-section")} />

        {/* Motivo 1 - Aprendo Rápido */}
        <SectionEasyLearning />

        {/* Motivo 2 - Vontade de Evoluir */}
        <SectionEvolving />

        {/* Motivo 3 - Criativo */}
        <SectionCreative />

        {/* Motivo 4 - Facilidade com Tecnologia */}
        <SectionTechAbility />

        {/* Motivo 5 - Tubete */}
        <SectionTubete />
      </main>

      {/* 6. Go to top action button */}
      <AnimatePresence>
        {scrollY > 500 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => handleScrollTo("hero-section")}
            className="fixed bottom-6 right-6 z-40 p-2.5 sm:p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-indigo-500/20 text-zinc-400 hover:text-white transition-all shadow-xl cursor-pointer hover:bg-zinc-800 active:scale-95 md:block hidden"
            title="Voltar ao início"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
