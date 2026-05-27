import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Sparkles, Compass, Lightbulb, Puzzle, Layers } from "lucide-react";

export default function SectionCreative() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  // Scroll Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const yContentLeft = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const yContentRight = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Floating animations configuration for cards
  const floatTransition1 = {
    y: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
    },
    hover: { scale: 1.04, duration: 0.2 },
  };

  const floatTransition2 = {
    y: {
      duration: 4,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
      delay: 0.5,
    },
    hover: { scale: 1.04, duration: 0.2 },
  };

  const floatTransition3 = {
    y: {
      duration: 3.5,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
      delay: 1,
    },
    hover: { scale: 1.04, duration: 0.2 },
  };

  return (
    <div
      ref={containerRef}
      id="creative-section"
      className="relative min-h-screen py-24 sm:py-32 flex items-center px-4 sm:px-8 bg-zinc-950 overflow-hidden"
    >
      {/* Parallax Background Glows */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial from-fuchsia-950/15 via-zinc-950 to-zinc-950 opacity-85 pointer-events-none"
      />
      
      {/* Decorative large wireframe circles */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [150, -150]), rotate: useTransform(scrollYProgress, [0, 1], [0, 90]) }}
        className="absolute w-[400px] h-[400px] border border-fuchsia-500/10 rounded-full top-1/4 left-[-100px] pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Context Text */}
        <motion.div
          style={{ y: yContentLeft }}
          className="lg:col-span-5 space-y-8 text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-zinc-600 tracking-widest text-sm">MOTIVO 03 / 05</span>
            <div className="h-[1px] w-12 bg-zinc-800" />
            <span className="inline-flex items-center gap-1.5 text-xs text-fuchsia-400 bg-fuchsia-500/10 px-2.5 py-1 rounded-full border border-fuchsia-500/20">
              <Lightbulb className="w-3.5 h-3.5" />
              Pensamento Lateral
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
            Sou Altamente <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-400 glow-text">
              Criativo
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans font-light leading-relaxed">
            Criatividade em TI não é sobre inventar regras, mas sobre encontrar caminhos mais eficientes para resolver gargalos. Gosto de estruturar algoritmos de forma criativa, desenhar fluxos de usuário cativantes e projetar arquiteturas limpas que economizam recursos do sistema.
          </p>

          {/* Slogan pill */}
          <div className="p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-xl flex items-center gap-3.5 max-w-sm">
            <div className="p-2.5 rounded-lg bg-fuchsia-900/20 border border-fuchsia-500/20 text-fuchsia-400">
              <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
            </div>
            <div className="text-xs font-mono text-zinc-400">
              &ldquo;A imaginação é a maior ferramenta de debugging que existe.&rdquo;
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating Cards Layout */}
        <motion.div
          style={{ y: yContentRight }}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Card 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={floatTransition1}
            whileHover="hover"
            variants={{ hover: { scale: 1.03 } }}
            className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-fuchsia-500/30 backdrop-blur-xl relative overflow-hidden h-[240px] group cursor-pointer transition-colors"
          >
            <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-fuchsia-500/5 rounded-full blur-[30px] pointer-events-none" />
            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-fuchsia-400 w-fit group-hover:bg-fuchsia-950/20 group-hover:border-fuchsia-500/30 transition-all">
              <Puzzle className="w-5 h-5" />
            </div>

            <div className="space-y-2 mt-4">
              <h4 className="text-base sm:text-lg font-display font-medium text-zinc-100 group-hover:text-fuchsia-300 transition-colors">
                Soluções Fora da Caixa
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Evito caminhos engessados. Investigar rotas alternativas nos permite contornar impedimentos sem comprometer prazos.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={floatTransition2}
            whileHover="hover"
            variants={{ hover: { scale: 1.03 } }}
            className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-pink-500/30 backdrop-blur-xl relative overflow-hidden h-[240px] sm:translate-y-8 group cursor-pointer transition-colors"
          >
            <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-pink-500/5 rounded-full blur-[30px] pointer-events-none" />
            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-pink-400 w-fit group-hover:bg-pink-950/20 group-hover:border-pink-500/30 transition-all">
              <Layers className="w-5 h-5" />
            </div>

            <div className="space-y-2 mt-4">
              <h4 className="text-base sm:text-lg font-display font-medium text-zinc-100 group-hover:text-pink-300 transition-colors">
                UX e Design Fluido
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Um sistema eficiente precisa ser amigável. Trato o front-end, as transições e os detalhes estáticos como prioritários.
              </p>
            </div>
          </motion.div>

          {/* Card 3 (Span 2 lines or centered on desktop) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={floatTransition3}
            whileHover="hover"
            variants={{ hover: { scale: 1.03 } }}
            className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-violet-500/30 backdrop-blur-xl relative overflow-hidden h-[240px] sm:col-span-2 sm:max-w-[420px] sm:mx-auto mt-6 sm:mt-0 group cursor-pointer transition-colors"
          >
            <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-violet-500/5 rounded-full blur-[30px] pointer-events-none" />
            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-violet-400 w-fit group-hover:bg-violet-950/20 group-hover:border-violet-500/30 transition-all">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="space-y-2 mt-4">
              <h4 className="text-base sm:text-lg font-display font-medium text-zinc-100 group-hover:text-violet-300 transition-colors">
                Adaptabilidade a Legados
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Utilizar criatividade técnica para refatorar fluxos complexos antigos sem interromper a estabilidade do produto em produção.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
