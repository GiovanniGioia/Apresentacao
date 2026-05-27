import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Monitor, Cpu, Database, Server, Settings, Check, Activity, RefreshCw } from "lucide-react";

export default function SectionTechAbility() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  // Strong Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-150, 150]);
  const yContentLeft = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yContentRight = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  // Systems diagnostic state
  const [selectedSubsystem, setSelectedSubsystem] = useState<"front" | "api" | "db" | "ops">("front");
  const [isRebooting, setIsRebooting] = useState(false);
  const [pingData, setPingData] = useState<number[]>([42, 38, 45, 39, 41]);

  useEffect(() => {
    // Generate random fluctuating ping outputs
    const interval = setInterval(() => {
      setPingData((prev) => {
        const next = [...prev.slice(1)];
        next.push(Math.floor(Math.random() * 15) + (selectedSubsystem === "ops" ? 12 : 30));
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [selectedSubsystem]);

  const subsystems = {
    front: {
      title: "Consoles Frontend",
      status: "Online",
      metrics: "React DOM / CSS Layouts / Render Speed",
      latency: "14ms",
      load: "2.4%",
      detail: "Conexões seguras HTTPS renderizando pacotes em tempo real sem gargalos.",
    },
    api: {
      title: "APIs e Microsserviços",
      status: "Ok",
      metrics: "JWT / REST endpoints / Express Server",
      latency: "28ms",
      load: "8.1%",
      detail: "Gateways otimizados com roteamento assíncrono protegendo chaves privadas.",
    },
    db: {
      title: "Indexadores de Banco de Dados",
      status: "Sincronizado",
      metrics: "PostgreSQL / SQLite / Local Storage",
      latency: "8ms",
      load: "4.7%",
      detail: "Consultas otimizadas com indexação avançada, garantindo integridade de dados.",
    },
    ops: {
      title: "Orquestradores de Infraestrutura",
      status: "Seguro",
      metrics: "Docker daemon / GCP Sandboxes",
      latency: "2ms",
      load: "11.2%",
      detail: "Processadores isolados automatizados contra falhas de concorrência.",
    },
  };

  const handleSimulatedReboot = () => {
    if (isRebooting) return;
    setIsRebooting(true);
    setTimeout(() => {
      setIsRebooting(false);
    }, 1200);
  };

  return (
    <div
      ref={containerRef}
      id="tech-ability-section"
      className="relative min-h-screen py-24 sm:py-32 flex items-center px-4 sm:px-8 bg-zinc-950 overflow-hidden select-none"
    >
      {/* Intense Parallax background */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial from-blue-950/20 via-zinc-950 to-zinc-950 opacity-90 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c4a6e08_1px,transparent_1px),linear-gradient(to_bottom,#0c4a6e08_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      {/* Atmospheric lighting blobs */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-120, 120]) }}
        className="absolute w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px] top-1/4 right-[5%] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Context Texts */}
        <motion.div
          style={{ y: yContentLeft }}
          className="lg:col-span-5 space-y-8 text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-zinc-600 tracking-widest text-sm">MOTIVO 04 / 05</span>
            <div className="h-[1px] w-12 bg-zinc-800" />
            <span className="inline-flex items-center gap-1.5 text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
              <Monitor className="w-3.5 h-3.5" />
              Domínio de Sistemas
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
            Tenho Facilidade <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 glow-blue">
              com Tecnologia
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans font-light leading-relaxed">
            Desde o hardware lógico até as camadas complexas de microsserviços em nuvem, tenho facilidade inata para rastrear logs, entender arquiteturas e depurar sistemas integrados. Resolver quebra-cabeças técnicos e automatizar tarefas repetitivas faz parte do meu dia a dia.
          </p>

          {/* Quick core tech pills list */}
          <div className="flex flex-wrap gap-2 pt-2">
            {["Hardware & Sistemas", "Sintonia de Redes", "DevOps & Docker", "APIs Seguras"].map((pill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-zinc-90 w/10 border border-zinc-800 text-xs font-mono text-zinc-400 rounded-lg flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Simulated Diagnostics Dashboard Panel */}
        <motion.div
          style={{ y: yContentRight }}
          className="lg:col-span-7"
          initial={{ opacity: 0, scale: 0.98, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Main frame box wrapper */}
          <div className="w-full bg-zinc-900/40 rounded-2xl border border-zinc-800/80 backdrop-blur-xl overflow-hidden terminal-window">
            
            {/* Window bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800/80 bg-zinc-950/60">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono text-zinc-400 font-medium">painel-diagnostico-ti.json</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-mono text-zinc-500">CPU LOAD:</span>
                  <span className="text-[10px] font-mono text-indigo-400 animate-pulse">{subsystems[selectedSubsystem].load}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-mono text-zinc-500">LATENCY:</span>
                  <span className="text-[10px] font-mono text-emerald-400">{subsystems[selectedSubsystem].latency}</span>
                </div>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-zinc-950/20">
              
              {/* Inside Left side: Navigation pills */}
              <div className="md:col-span-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-3 md:pb-0 scrollbar-none">
                <button
                  onClick={() => setSelectedSubsystem("front")}
                  className={`flex flex-1 md:flex-initial items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 truncate ${
                    selectedSubsystem === "front"
                      ? "bg-blue-950/20 border-blue-500/30 text-blue-300"
                      : "bg-zinc-900/10 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                  }`}
                >
                  <Monitor className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono">Consoles UI</span>
                </button>

                <button
                  onClick={() => setSelectedSubsystem("api")}
                  className={`flex flex-1 md:flex-initial items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 truncate ${
                    selectedSubsystem === "api"
                      ? "bg-blue-950/20 border-blue-500/30 text-blue-300"
                      : "bg-zinc-900/10 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                  }`}
                >
                  <Server className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono">API Router</span>
                </button>

                <button
                  onClick={() => setSelectedSubsystem("db")}
                  className={`flex flex-1 md:flex-initial items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 truncate ${
                    selectedSubsystem === "db"
                      ? "bg-blue-950/20 border-blue-500/30 text-blue-300"
                      : "bg-zinc-900/10 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                  }`}
                >
                  <Database className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono">SQL Datasets</span>
                </button>

                <button
                  onClick={() => setSelectedSubsystem("ops")}
                  className={`flex flex-1 md:flex-initial items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 truncate ${
                    selectedSubsystem === "ops"
                      ? "bg-blue-950/20 border-blue-500/30 text-blue-300"
                      : "bg-zinc-900/10 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                  }`}
                >
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono">Sandboxes</span>
                </button>
              </div>

              {/* Inside Right side: Active state monitor output */}
              <div className="md:col-span-8 flex flex-col justify-between space-y-5 bg-black/40 border border-zinc-800/50 p-5 rounded-2xl min-h-[220px]">
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-zinc-500 tracking-wider">SUBSISTEMA ATIVO</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-[10px] text-emerald-400 font-mono border border-emerald-500/20 uppercase font-semibold">
                      {isRebooting ? "REBOOTING..." : subsystems[selectedSubsystem].status}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-200 font-display">
                    {subsystems[selectedSubsystem].title}
                  </h3>
                  
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {subsystems[selectedSubsystem].detail}
                  </p>

                  <div className="text-[11px] font-mono text-zinc-500 flex flex-wrap gap-x-2">
                    <span className="text-indigo-400 font-medium">TECNOLOGIA:</span>
                    <span>{subsystems[selectedSubsystem].metrics}</span>
                  </div>
                </div>

                {/* Simulated Sparkline / Latency Activity */}
                <div className="space-y-2 pt-2 border-t border-zinc-900">
                  <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-blue-400" />
                      MONITORAMENTO DE LATÊNCIA
                    </span>
                    <span>MÉDIA: {isRebooting ? "0ms" : subsystems[selectedSubsystem].latency}</span>
                  </div>

                  {/* Spark bars */}
                  <div className="flex items-end gap-1.5 h-10 pt-2 px-1">
                    {pingData.map((ping, idx) => (
                      <motion.div
                        key={idx}
                        className={`w-full rounded-t-sm ${
                          isRebooting ? "bg-red-500/20" : "bg-gradient-to-t from-blue-500 to-indigo-500"
                        }`}
                        style={{ height: `${isRebooting ? 10 : Math.min(100, ping * 2.2)}%` }}
                        animate={{ scaleY: [0.9, 1.1, 1], originY: 1 }}
                        transition={{ repeat: Infinity, duration: 1.2, delay: idx * 0.15 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div className="flex justify-end pt-1">
                  <button
                    onClick={handleSimulatedReboot}
                    disabled={isRebooting}
                    className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-800/80 hover:bg-zinc-800 active:scale-95 text-[11px] font-mono text-zinc-300 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${isRebooting ? "animate-spin text-blue-400" : ""}`} />
                    Ajustar Parâmetros (Reboot)
                  </button>
                </div>

              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
