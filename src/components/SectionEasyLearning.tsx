import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Brain, Cpu, Sparkles, CheckCircle, Terminal as TermIcon, Play } from "lucide-react";

export default function SectionEasyLearning() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  // Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const yContent = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Terminal mock state
  const [activeTab, setActiveTab] = useState<"docker" | "react" | "python" | "clouds">("react");
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(true);
  const [logText, setLogText] = useState<string[]>(["[LOG]: React system loaded on environment."]);

  const skillsData = {
    react: {
      name: "React 19 & Next.js",
      speed: "1.2s",
      commands: [
        "npm install react@19 next@canary",
        "Initializing Server Components...",
        "Creating layout.tsx and page.tsx template...",
        "Compiling responsive styling with Tailwind V4...",
        "✔ Framework React implementado com sucesso!"
      ],
    },
    docker: {
      name: "Docker & Conteinerização",
      speed: "1.8s",
      commands: [
        "docker build -t app-ti-contêiner:latest .",
        "Layer 1/3: Installing Alpine Linux packages...",
        "Layer 2/3: Bundling secure backends on port 3000...",
        "Layer 3/3: Instantiating container healthchecks...",
        "✔ Container instanciado e operacional!"
      ],
    },
    python: {
      name: "FastAPI & Integrações AI",
      speed: "1.5s",
      commands: [
        "pip install fastapi uvicorn google-genai",
        "Connecting Google Gemini clients with environment credentials...",
        "Constructing high-performance model prompt engineering...",
        "Exposing router routes with Pydantic schemas...",
        "✔ Endpoints de Inteligência Artificial prontos!"
      ],
    },
    clouds: {
      name: "Deploy & Cloud Run (GCP)",
      speed: "2.1s",
      commands: [
        "gcloud run deploy portfolio-ti --region us-east1",
        "Uploading builds to Google Container Registry...",
        "Applying IAM credentials and securing TLS endpoints...",
        "Traffic routed to port 3000 automatically...",
        "✔ Deploy e HTTPS ativo na Cloud!"
      ],
    },
  };

  const handleLearnFramework = (key: "docker" | "react" | "python" | "clouds") => {
    if (loading) return;
    setActiveTab(key);
    setLoading(true);
    setComplete(false);
    setLogText(["$ iniciando absorção de tecnologia..."]);

    const commands = skillsData[key].commands;
    let index = 0;

    const interval = setInterval(() => {
      if (index < commands.length) {
        setLogText((prev) => [...prev, `> ${commands[index]}`]);
        index++;
      } else {
        clearInterval(interval);
        setLoading(false);
        setComplete(true);
      }
    }, 450);
  };

  return (
    <div
      ref={containerRef}
      id="easy-learning-section"
      className="relative min-h-screen py-24 sm:py-32 flex items-center px-4 sm:px-8 bg-zinc-950 overflow-hidden select-none"
    >
      {/* Parallax elements in Background */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial from-violet-950/20 via-zinc-950 to-zinc-950 opacity-80 pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 150]) }}
        className="absolute w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] rounded-full bg-indigo-500/5 blur-[100px] top-1/4 right-[10%] pointer-events-none"
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Content wrapper */}
      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Context Card */}
        <motion.div
          style={{ y: yContent }}
          className="lg:col-span-5 space-y-8 text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section Number Counter */}
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-zinc-600 tracking-widest text-sm">MOTIVO 01 / 05</span>
            <div className="h-[1px] w-12 bg-zinc-800" />
            <span className="inline-flex items-center gap-1.5 text-xs text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
              <Brain className="w-3 h-3" />
              Alta Adaptabilidade
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
            Aprendo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 glow-blue">
              Extremamente Rápido
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans font-light leading-relaxed">
            Novas ferramentas, sistemas e tecnologias não me assustam. Pelo contrário: me motivam. Gosto de decifrar documentações, entender o escopo sob demanda e colocar o conhecimento em prática com velocidade e qualidade técnica.
          </p>

          {/* Core metrics visual */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
            <div className="space-y-1">
              <div className="text-xs text-zinc-500 font-mono">CURVA DE APRENDIZADO</div>
              <div className="text-xl sm:text-2xl font-display font-semibold text-zinc-200">Exponencial</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-zinc-500 font-mono">PESQUISA & AUTONOMIA</div>
              <div className="text-xl sm:text-2xl font-display font-semibold text-zinc-200">100% Autodidata</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Code Simulator Widget */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 40]) }}
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Outer container */}
          <div className="w-full bg-zinc-900/40 rounded-2xl border border-zinc-800/80 backdrop-blur-xl overflow-hidden terminal-window">
            {/* Header bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-950/70">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/70" />
                <span className="w-3 h-3 rounded-full bg-amber-500/70" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
                <span className="text-xs font-mono text-zinc-500 ml-2">fast-learning-simulator.sh</span>
              </div>
              <div className="flex items-center gap-1">
                <TermIcon className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-[10px] font-mono text-zinc-500">BASH</span>
              </div>
            </div>

            {/* Quick interactive navigation to learn technologies */}
            <div className="grid grid-cols-4 gap-1 p-2 bg-zinc-950/40 border-b border-zinc-900">
              {(Object.keys(skillsData) as Array<"docker" | "react" | "python" | "clouds">).map((key) => (
                <button
                  key={key}
                  onClick={() => handleLearnFramework(key)}
                  className={`py-2 px-1 text-[11px] sm:text-xs font-mono rounded-lg transition-all duration-200 cursor-pointer text-center truncate ${
                    activeTab === key
                      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/40 border border-transparent"
                  }`}
                >
                  {skillsData[key].name.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Simulated output screens */}
            <div className="p-5 font-mono text-xs sm:text-sm text-zinc-300 space-y-3 min-h-[190px] bg-black/40 flex flex-col justify-between">
              <div className="space-y-1.5 overflow-hidden">
                {logText.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`${
                      line.startsWith("✔")
                        ? "text-emerald-400 font-bold"
                        : line.startsWith("$")
                        ? "text-indigo-400 font-medium"
                        : "text-zinc-300"
                    }`}
                  >
                    {line}
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex items-center gap-1.5 text-indigo-400/90 italic animate-pulse mt-1">
                    <Cpu className="w-3.5 h-3.5 animate-spin" />
                    <span>Processando e absorvendo conceitos...</span>
                  </div>
                )}
              </div>

              {/* Action trigger footer inside terminal */}
              <div className="flex flex-col sm:flex-row items-center justify-between border-t border-zinc-800/60 pt-4 mt-4 gap-3 text-zinc-500 text-xs text-left w-full">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${complete ? "bg-emerald-500" : "bg-amber-500 animate-ping"}`} />
                  <span>Tecnologia ativa: <strong className="text-zinc-300">{skillsData[activeTab].name}</strong></span>
                </div>

                <button
                  onClick={() => handleLearnFramework(activeTab)}
                  disabled={loading}
                  className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-700/80 hover:bg-zinc-800 active:scale-95 hover:text-indigo-300 text-zinc-300 rounded-md font-mono text-[11px] transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3 h-3" />
                  Rodar Absorção
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
