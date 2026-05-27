import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "motion/react";
import { Sparkles, HelpCircle, Flame, Check, Heart } from "lucide-react";

export default function SectionTubete() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  // Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const yContentLeft = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yContentRight = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  // Active tubete selection: "fibra" or "snack"
  const [activeMeme, setActiveMeme] = useState<"fibra" | "snack" | null>(null);
  const [confettiActive, setConfettiActive] = useState(false);
  const [fusing, setFusing] = useState(false);
  const [fused, setFused] = useState(false);

  // Trigger confetti and fun feedback
  const triggerTubeteAction = (type: "fibra" | "snack") => {
    setActiveMeme(type);
    if (type === "snack") {
      setConfettiActive(true);
      setTimeout(() => setConfettiActive(false), 3000);
    } else if (type === "fibra") {
      setFusing(true);
      setFused(false);
      setTimeout(() => {
        setFusing(false);
        setFused(true);
        setConfettiActive(true);
        setTimeout(() => setConfettiActive(false), 2000);
      }, 1500);
    }
  };

  return (
    <div
      ref={containerRef}
      id="tubete-section"
      className="relative min-h-screen py-24 sm:py-32 flex items-center px-4 sm:px-8 bg-zinc-950 overflow-hidden select-none"
    >
      {/* Parallax Background Glows */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial from-amber-950/15 via-zinc-950 to-zinc-950 opacity-90 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#b4530905_1px,transparent_1px),linear-gradient(to_bottom,#b4530905_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Decorative Blur Orbs */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-80, 80]) }}
        className="absolute w-[280px] h-[280px] rounded-full bg-amber-500/5 blur-[100px] top-1/3 left-10 pointer-events-none"
      />

      {/* Dynamic Confetti Trigger Canvas */}
      {confettiActive && <ConfettiOverlay />}

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Humorous Text content with giant layouts */}
        <motion.div
          style={{ y: yContentLeft }}
          className="lg:col-span-5 space-y-8 text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-zinc-600 tracking-widest text-sm">MOTIVO 05 / 05</span>
            <div className="h-[1px] w-12 bg-zinc-800" />
            <span className="inline-flex items-center gap-1.5 text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              <HelpCircle className="w-3.5 h-3.5" />
              Quebrando o Gelo
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-tight">
              Sei o que é <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400 glow-text">
                Tubete
              </span>
            </h2>
            <p className="text-xl sm:text-2xl font-mono text-amber-500/90 italic font-medium">
              &ldquo;Muita gente não sabe. Eu sei.&rdquo;
            </p>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans font-light leading-relaxed">
            Seja o tubete de proteção termorretrátil indispensável para emendas de fusão de fibra óptica de alto desempenho na infraestrutura, ou aquele rolinho crocante de wafer recheado de chocolate que salva os desenvolvedores de hipoglicemia no plantão do backend... Eu posso garantir pleno domínio de ambos os escopos!
          </p>

          <div className="text-xs font-mono text-zinc-500 border-l border-zinc-800 pl-4 py-1">
            * Seletor de Tubetes ativo abaixo. Clique em um dos modelos ao lado para testar a fusão!
          </div>
        </motion.div>

        {/* Right Column: Beautiful Interactive Joke Widgets */}
        <motion.div
          style={{ y: yContentRight }}
          className="lg:col-span-7 flex flex-col gap-6"
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Main Select Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Card Option 1: Fibra Óptica */}
            <button
              onClick={() => triggerTubeteAction("fibra")}
              className={`p-6 bg-zinc-90 w/10 border text-left rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                activeMeme === "fibra"
                  ? "border-amber-500/40 bg-zinc-900/50 shadow-lg shadow-amber-500/5"
                  : "border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-700/60"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-zinc-500">DEFINIÇÃO INFRA</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  FUSÃO
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Termorretrátil de Fusão
              </h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Tubinho de plástico com alma de aço usado para blindar a emenda da fibra de internet rápida.
              </p>

              {/* Graphic container */}
              <div className="h-16 flex items-center justify-center mt-5 bg-black/40 rounded-xl border border-zinc-900 overflow-hidden">
                <div className="relative w-4/5 h-4 flex items-center">
                  {/* Fibre core wire visual */}
                  <div className="absolute inset-x-0 h-[1.5px] bg-sky-500" />
                  {/* Metal reinforce tube rod */}
                  <div className={`absolute left-1/4 right-1/4 h-2 bg-gradient-to-r from-zinc-400 to-zinc-500 rounded border border-zinc-600 transition-all ${fusing ? "animate-pulse scale-95" : ""} ${fused ? "border-emerald-500 bg-gradient-to-r from-emerald-500 to-emerald-400" : ""}`} />
                  {/* Glass sleeve tube */}
                  <div className={`absolute left-[20%] right-[20%] h-3.5 rounded-full border border-white/20 bg-white/10 ${fusing ? "scale-95 bg-amber-500/25" : ""} ${fused ? "scale-[0.85] opacity-90 border-emerald-500/30 bg-emerald-500/20" : ""}`} />
                  
                  {/* Spark indicator for fusion */}
                  {fusing && (
                    <div className="absolute inset-0 flex justify-center items-center">
                      <Flame className="w-5 h-5 text-amber-500 animate-bounce" />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <span className="text-[11px] font-mono text-amber-500/70 group-hover:text-amber-400 transition-colors flex items-center gap-1">
                  Verificar Fusão <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </button>

            {/* Card Option 2: Wafer Snack */}
            <button
              onClick={() => triggerTubeteAction("snack")}
              className={`p-6 bg-zinc-90 w/10 border text-left rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                activeMeme === "snack"
                  ? "border-amber-500/40 bg-zinc-900/50 shadow-lg shadow-amber-500/5"
                  : "border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-700/60"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-zinc-500">DEFINIÇÃO GASTRONÔMICA</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-pink-500/10 text-pink-400 border border-pink-500/20">
                  BURNOUT SHIELD
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Wafer de Chocolate
              </h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Aquele canudinho doce de padaria crocante que mantém a glicose alta no desenvolvimento.
              </p>

              {/* Graphic container cookie */}
              <div className="h-16 flex items-center justify-center mt-5 bg-black/40 rounded-xl border border-zinc-900/80 overflow-hidden">
                <div className="relative w-4/5 h-2.5 bg-amber-200/90 rounded border border-amber-300/40 rotate-1 flex items-center overflow-hidden">
                  {/* Chocolate spirals inside snack */}
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_8px,#78350f_8px,#78350f_16px)] opacity-60" />
                  <div className="absolute inset-y-0 right-0 w-3 bg-[#541e1b]" />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <span className="text-[11px] font-mono text-amber-500/70 group-hover:text-amber-400 transition-colors flex items-center gap-1">
                  Absorver Carboidrato <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </button>

          </div>

          {/* Feedback logs panel dynamically populated */}
          <AnimatePresence mode="wait">
            {activeMeme && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl font-mono text-xs sm:text-sm text-zinc-300 backdrop-blur-md"
              >
                {activeMeme === "fibra" ? (
                  <div className="space-y-2">
                    <div className="text-emerald-400 font-bold flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Splicing Tool V1.1</span>
                    </div>
                    {fusing ? (
                      <p className="text-zinc-400 italic">Aplicando calor... Contraindo cilindro protetor no arco voltaico...</p>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-zinc-200">&gt; Perda estimada de fusão: <b className="text-emerald-400 font-extrabold">0.01 dB</b> (Altíssima qualidade!)</p>
                        <p className="text-zinc-400">Parabéns. O sinal de internet de 10Gbps está blindado e não vai cair na sexta feira pré-feriado!</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-rose-400 font-bold flex items-center gap-2">
                      <Heart className="w-4 h-4 fill-rose-500/20 text-rose-400 shrink-0" />
                      <span>Wafer Engine Active!</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-zinc-200">&gt; Carboidratos recarregados. Glicose: <b className="text-yellow-400 font-extrabold">Ideal</b></p>
                      <p className="text-zinc-400">O backup e o build agora rodarão mais tranquilos. Pronto para otimizar mais 1000 linhas de código.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </div>
  );
}

// Particle Canvas Confetti component
function ConfettiOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ["#f59e0b", "#eab308", "#3b82f6", "#10b981", "#ec4899", "#8b5cf6"];
    const config = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * -height - 20,
      vx: (Math.random() - 0.5) * 5,
      vy: Math.random() * 5 + 3,
      r: Math.random() * 4 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
    }));

    const update = () => {
      ctx.clearRect(0, 0, width, height);

      config.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.rotSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r, p.r * 2, p.r);
        ctx.restore();
      });

      animFrame = requestAnimationFrame(update);
    };

    update();

    return () => cancelAnimationFrame(animFrame);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-50 pointer-events-none" />;
}
