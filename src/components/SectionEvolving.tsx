import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { TrendingUp, Award, Rocket, CheckCircle2, ChevronRight, Zap } from "lucide-react";

export default function SectionEvolving() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  // Scroll Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const yContentLeft = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yContentRight = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  // Skill stages interactive state
  const [selectedPhase, setSelectedPhase] = useState<number>(2);

  const learningPhases = [
    {
      year: "Fase 1",
      title: "Fundamentos Sólidos",
      desc: "Domínio de algoritmos, lógica, redes de computadores, arquitetura básica e metodologias ágeis.",
      metric: "Consolidação",
      skills: ["Estrutura de Dados", "Bancos Relacionais", "Git & Controle de Versão", "Linguagens Core"],
    },
    {
      year: "Fase 2",
      title: "Fullstack & Cloud",
      desc: "Implementação de microsserviços modernos, segurança em APIs, conteinerização e pipelines de CI/CD.",
      metric: "Autonomia",
      skills: ["React / Server Actions", "Node.js & Express", "Docker & Kubernetes", "Cloud Deployments"],
    },
    {
      year: "Fase 3",
      title: "AI & Arquiteturas Especializadas",
      desc: "Fase atual. Integrando modelos de linguagem (LLMs), orquestração avançada e otimização de performance técnica.",
      metric: "Evolução Contínua",
      skills: ["Integrações Gemini API", "Vector Databases", "DevOps Avançado", "Arquitetura Clean Code"],
    },
  ];

  const valuePillars = [
    { label: "Vontade de Aprender", pct: 100 },
    { label: "Resolução de Problemas", pct: 95 },
    { label: "Colaboração em Equipe", pct: 90 },
    { label: "Foco em Performance", pct: 95 },
  ];

  return (
    <div
      ref={containerRef}
      id="evolving-section"
      className="relative min-h-screen py-24 sm:py-32 flex items-center px-4 sm:px-8 bg-black overflow-hidden select-none"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial from-emerald-950/15 via-black to-black opacity-80 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#11182740_1px,transparent_1px),linear-gradient(to_bottom,#11182740_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Decorative Blur Spheres */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
        className="absolute w-[300px] h-[300px] rounded-full bg-emerald-500/5 blur-[120px] bottom-1/4 left-[5%] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Visual progression map */}
        <motion.div
          style={{ y: yContentLeft }}
          className="lg:col-span-7 space-y-8 order-2 lg:order-1"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Interactive Timeline Tabs */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-zinc-500 tracking-wider">CRONOGRAMA DE EVOLUÇÃO CONTÍNUA</h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {learningPhases.map((phase, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhase(idx)}
                  className={`p-3 relative rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    selectedPhase === idx
                      ? "bg-emerald-950/20 border-emerald-500/30 shadow-lg shadow-emerald-500/5"
                      : "bg-zinc-900/35 border-zinc-800/80 hover:border-zinc-700/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono ${selectedPhase === idx ? "text-emerald-400" : "text-zinc-500"}`}>
                      {phase.year}
                    </span>
                    {selectedPhase === idx && <Zap className="w-3 h-3 text-emerald-400 animate-pulse" />}
                  </div>
                  <h4 className={`text-xs sm:text-sm font-semibold truncate mt-1 ${selectedPhase === idx ? "text-white" : "text-zinc-400"}`}>
                    {phase.title.split(" ")[0]}
                  </h4>
                </button>
              ))}
            </div>
          </div>

          {/* Active Phase details card */}
          <div className="bg-zinc-900/30 border border-zinc-800/70 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 max-w-fit">
                Métrica: {learningPhases[selectedPhase].metric}
              </span>
              <span className="text-xs text-zinc-500 font-mono">Foco Profissional</span>
            </div>

            <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
              {learningPhases[selectedPhase].title}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed mb-6">
              {learningPhases[selectedPhase].desc}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {learningPhases[selectedPhase].skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2 text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-mono">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core dynamic progress bars */}
          <div className="space-y-4 pt-4 border-t border-zinc-900">
            <h3 className="text-xs font-mono text-zinc-500 tracking-wider">INDICADORES DE CRESCIMENTO</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {valuePillars.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">{item.label}</span>
                    <span className="text-emerald-400">{isInView ? item.pct : 0}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.pct}%` } : {}}
                      transition={{ duration: 1.2, delay: idx * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Context text */}
        <motion.div
          style={{ y: yContentRight }}
          className="lg:col-span-5 space-y-8 text-left order-1 lg:order-2"
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-zinc-600 tracking-widest text-sm">MOTIVO 02 / 05</span>
            <div className="h-[1px] w-12 bg-zinc-800" />
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <TrendingUp className="w-3.5 h-3.5" />
              Evolução e Carreira
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
            Vontade de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 glow-green">
              Evoluir Diariamente
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans font-light leading-relaxed">
            Profissionais estáticos ficam para trás na velocidade de inovação atual. Minha dedicação primária está no aprendizado estruturado e no aprimoramento contínuo das minhas competências. Estou sempre em busca de elevar o padrão de entrega do meu time e contribuir com novas abordagens.
          </p>

          <div className="flex flex-col gap-3.5 pt-2">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400 shrink-0 mt-0.5">
                <Rocket className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-semibold text-zinc-200">Parceria de longo prazo</h5>
                <p className="text-xs text-zinc-400 leading-relaxed">Cresço junto com o crescimento estrutural e tecnológico da empresa.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-indigo-400 shrink-0 mt-0.5">
                <Award className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-semibold text-zinc-200">Abraço Desafios Complexos</h5>
                <p className="text-xs text-zinc-400 leading-relaxed">Busco ativamente soluções seguras para cenários e gargalos operacionais.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
