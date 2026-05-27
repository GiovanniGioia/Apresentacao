import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, Sparkles, Terminal } from "lucide-react";

interface HeroSectionProps {
  onExploreClick: () => void;
}

export default function HeroSection({ onExploreClick }: HeroSectionProps) {
  // Parallax elements
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 600], [0, 180]);
  const yGlow = useTransform(scrollY, [0, 600], [0, 80]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden bg-radial from-zinc-950 via-zinc-950 to-neutral-950 z-10"
    >
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Decorative Interactive Background Glows */}
      <motion.div
        style={{ y: yGlow, opacity: opacityText }}
        className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-indigo-500/10 blur-[80px] sm:blur-[120px] top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
      />
      <motion.div
        style={{ y: yGlow, opacity: opacityText }}
        className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-purple-500/10 blur-[80px] sm:blur-[120px] bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 pointer-events-none"
      />

      {/* Hero Content */}
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="flex flex-col items-center text-center max-w-4xl relative z-20 space-y-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Subtle Tech Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-indigo-400 font-mono"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>PORTFÓLIO DE CONTRATAÇÃO</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 via-white to-zinc-400 leading-tight">
          5 motivos para me <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 glow-text drop-shadow-[0_0_25px_rgba(99,102,241,0.2)]">
            contratar no TI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-zinc-400 font-sans font-light max-w-2xl leading-relaxed">
          Tecnologia, criatividade e vontade de evoluir. Descubra os pilares que me tornam o reforço perfeito para a sua equipe.
        </p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center w-full"
        >
          <button
            onClick={onExploreClick}
            id="hero-explore-btn"
            className="group relative px-8 py-4 w-full sm:w-auto rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all duration-200 overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            <span className="relative flex items-center justify-center gap-2">
              Ver motivos
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-200" />
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Floating Sparkle element for creative vibe */}
      <motion.div
        className="absolute top-1/3 right-[15%] hidden md:block text-zinc-800"
        animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="w-8 h-8 text-indigo-500/40" />
      </motion.div>

      {/* Scroll indicator mouse anim */}
      <motion.div
        style={{ opacity: opacityText }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-zinc-500 hover:text-zinc-300 transition-colors duration-200 hidden sm:flex"
        onClick={onExploreClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span className="text-[10px] tracking-widest uppercase font-mono">SCROLL</span>
        <div className="w-5 h-8 rounded-full border border-zinc-700 p-1 flex justify-center">
          <motion.div
            className="w-1 h-2 rounded-full bg-zinc-400"
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
