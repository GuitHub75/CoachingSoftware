import { useState } from "react";
import {
  Sparkles,
  Play,
  Users,
  Camera,
  Monitor,
  Sliders,
  Plus,
  RotateCcw,
  Download,
  Share2,
  Eye,
  Zap,
  Image,
  Film,
  User,
  Move3D,
} from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useUser } from "./user-context";

const aiPlayers = [
  { id: 1, name: "Pilar Izquierdo", position: { x: 25, y: 75 }, number: 1 },
  { id: 2, name: "Hooker", position: { x: 30, y: 75 }, number: 2 },
  { id: 3, name: "Pilar Derecho", position: { x: 35, y: 75 }, number: 3 },
  { id: 4, name: "Segunda Linea", position: { x: 28, y: 65 }, number: 4 },
  { id: 5, name: "Segunda Linea", position: { x: 33, y: 65 }, number: 5 },
  { id: 6, name: "Flanker Ciego", position: { x: 22, y: 58 }, number: 6 },
  { id: 7, name: "Flanker Abierto", position: { x: 38, y: 58 }, number: 7 },
  { id: 8, name: "Number Eight", position: { x: 30, y: 55 }, number: 8 },
  { id: 9, name: "Medio Scrum", position: { x: 40, y: 50 }, number: 9 },
  { id: 10, name: "Apertura", position: { x: 48, y: 42 }, number: 10 },
  { id: 11, name: "Wing Izquierdo", position: { x: 10, y: 30 }, number: 11 },
  { id: 12, name: "Primer Centro", position: { x: 55, y: 35 }, number: 12 },
  { id: 13, name: "Segundo Centro", position: { x: 65, y: 30 }, number: 13 },
  { id: 14, name: "Wing Derecho", position: { x: 88, y: 25 }, number: 14 },
  { id: 15, name: "Fullback", position: { x: 50, y: 15 }, number: 15 },
];

const cameraAngles = [
  { id: "broadcast", label: "Transmision TV", icon: Monitor },
  { id: "tactical", label: "Vista Tactica", icon: Eye },
  { id: "sideline", label: "Linea Lateral", icon: Camera },
  { id: "player", label: "Primera Persona", icon: User },
];

const scenePresets = [
  {
    id: 1,
    name: "Estadio Rugby",
    desc: "Campo abierto con tribuna completa",
    capacity: "45,000",
    img: "https://images.unsplash.com/photo-1760163506380-2be2a2f8bf0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHN0YWRpdW0lMjBjcm93ZCUyMGZhbnN8ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Indoor Rugby",
    desc: "Campo cerrado de entrenamiento",
    capacity: "3,000",
    img: "https://images.unsplash.com/photo-1674748597421-2d77b9ca5084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHRyYWluaW5nJTIwaW5kb29yJTIwZ3ltfGVufDF8fHx8MTc3MzMyNzY3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Campo Entrenamiento",
    desc: "Cancha al aire libre",
    capacity: "1,500",
    img: "https://images.unsplash.com/photo-1609182735477-55318c15b8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGZpZWxkJTIwcGl0Y2glMjBncmVlbnxlbnwxfHx8fDE3NzMzMjc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function AIProduction() {
  const { currentUser } = useUser();
  const [selectedScene, setSelectedScene] = useState(1);
  const [selectedCamera, setSelectedCamera] = useState("broadcast");
  const [crowdDensity, setCrowdDensity] = useState(75);
  const [playerRealism, setPlayerRealism] = useState(90);
  const [lightingTime, setLightingTime] = useState(65);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [showCoachOverlay, setShowCoachOverlay] = useState(true);
  const [mobileTab, setMobileTab] = useState<"preview" | "controls">("preview");

  const handleRender = () => {
    setIsRendering(true);
    setRenderProgress(0);
    const interval = setInterval(() => {
      setRenderProgress((p) => {
        if (p >= 100) { clearInterval(interval); setIsRendering(false); return 100; }
        return p + 2;
      });
    }, 100);
  };

  const currentScene = scenePresets.find((s) => s.id === selectedScene)!;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[12px] text-accent uppercase tracking-wider">Inteligencia Artificial - Rugby</span>
          </div>
          <h1 className="text-foreground text-[18px] sm:text-[24px]">Produccion Virtual 1:1</h1>
          <p className="text-muted-foreground text-[12px] sm:text-[14px] mt-1">
            Genera escenarios realistas con equipo de rugby XV completo
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all text-[13px] sm:text-[14px]">
            <Download className="w-4 h-4" />Exportar
          </button>
          <button onClick={handleRender} disabled={isRendering} className="flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-accent to-primary text-white hover:opacity-90 transition-all disabled:opacity-50 text-[13px] sm:text-[14px]">
            <Zap className="w-4 h-4" />{isRendering ? `${renderProgress}%` : "Generar"}
          </button>
        </div>
      </div>

      {/* Render Progress */}
      {isRendering && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card border border-accent/30 p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[11px] sm:text-[13px] text-accent">Procesando con IA...</span>
            </div>
            <span className="text-[11px] sm:text-[13px] text-foreground">{renderProgress}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-accent to-primary rounded-full" animate={{ width: `${renderProgress}%` }} />
          </div>
          <div className="flex gap-2 sm:gap-4 mt-2 text-[9px] sm:text-[11px] text-muted-foreground flex-wrap">
            <span className={renderProgress > 15 ? "text-primary" : ""}>Escenario cargado</span>
            <span className={renderProgress > 35 ? "text-primary" : ""}>Forwards generados</span>
            <span className={renderProgress > 55 ? "text-primary" : ""}>Backs posicionados</span>
            <span className={renderProgress > 75 ? "text-primary" : ""}>Publico renderizado</span>
            <span className={renderProgress > 92 ? "text-primary" : ""}>Iluminacion final</span>
          </div>
        </motion.div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="xl:hidden flex p-1 rounded-xl bg-card border border-border">
        <button
          onClick={() => setMobileTab("preview")}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
            mobileTab === "preview" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
          }`}
        >
          <Camera className="w-4 h-4" />
          Vista Previa
        </button>
        <button
          onClick={() => setMobileTab("controls")}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
            mobileTab === "controls" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
          }`}
        >
          <Sliders className="w-4 h-4" />
          Controles
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-4 sm:gap-6">
        {/* Main Preview */}
        <div className={`space-y-4 ${mobileTab !== "preview" ? "hidden xl:block" : ""}`}>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border">
            <ImageWithFallback src={currentScene.img} alt={currentScene.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            {/* AI Players */}
            <div className="absolute inset-0">
              {aiPlayers.map((player, i) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="absolute"
                  style={{ left: `${player.position.x}%`, top: `${player.position.y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="relative group cursor-pointer">
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shadow-lg relative z-10 text-[10px] text-white ${
                      player.number <= 8
                        ? "bg-gradient-to-br from-blue-600 to-blue-800 border border-blue-400/50"
                        : "bg-gradient-to-br from-cyan-600 to-cyan-800 border border-cyan-400/50"
                    }`}>
                      {player.number}
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 hidden group-hover:block bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap">
                      {player.name}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Coach Overlay */}
            {showCoachOverlay && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="absolute bottom-4 left-4 flex items-end gap-3 z-20">
                <div className="relative w-[130px] rounded-xl overflow-hidden border border-white/20 shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1750949630453-ec7af6e4e78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGNvYWNoJTIwdHJhaW5pbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMzI3NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Entrenador"
                    className="w-full h-[80px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1.5">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[9px] text-white">ENTRENADOR</span>
                    </div>
                  </div>
                </div>
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-2 max-w-[180px]">
                  <p className="text-[10px] text-white/90">"Observen la formacion del scrum, los pilares deben mantener la posicion..."</p>
                </div>
              </motion.div>
            )}

            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-accent" />
              <span className="text-[11px] text-white">
                Publico: {Math.floor(parseInt(currentScene.capacity.replace(",", "")) * crowdDensity / 100).toLocaleString()}
              </span>
            </div>
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-primary" />
              <span className="text-[11px] text-white">{cameraAngles.find((c) => c.id === selectedCamera)?.label}</span>
            </div>
          </div>

          {/* Camera Angles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {cameraAngles.map((cam) => (
              <button
                key={cam.id}
                onClick={() => setSelectedCamera(cam.id)}
                className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                  selectedCamera === cam.id ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/30"
                }`}
              >
                <cam.icon className="w-4 h-4" /><span className="text-[13px]">{cam.label}</span>
              </button>
            ))}
          </div>

          {/* Scene Presets */}
          <div>
            <h3 className="text-foreground mb-3">Escenarios de Rugby</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {scenePresets.map((scene) => (
                <button key={scene.id} onClick={() => setSelectedScene(scene.id)}
                  className={`relative overflow-hidden rounded-xl border transition-all group ${selectedScene === scene.id ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/30"}`}>
                  <ImageWithFallback src={scene.img} alt={scene.name} className="w-full h-[100px] object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5">
                    <p className="text-[12px] text-white">{scene.name}</p>
                    <p className="text-[10px] text-white/60">{scene.desc} - Cap. {scene.capacity}</p>
                  </div>
                  {selectedScene === scene.id && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center"><Eye className="w-3 h-3 text-primary-foreground" /></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className={`space-y-4 ${mobileTab !== "controls" ? "hidden xl:block" : ""}`}>
          {/* AI Players List */}
          <div className="rounded-xl bg-card border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-accent" /><h4 className="text-foreground text-[14px]">Equipo Rugby XV - IA</h4>
              </div>
              <button className="text-[12px] text-primary flex items-center gap-1"><Plus className="w-3 h-3" />Agregar</button>
            </div>
            <div className="mb-2 flex gap-2">
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Forwards (1-8)</span>
              <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">Backs (9-15)</span>
            </div>
            <div className="space-y-1.5 max-h-[300px] overflow-y-auto">
              {aiPlayers.map((player) => (
                <div key={player.id} className="flex items-center gap-2.5 p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-all">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] text-white ${
                    player.number <= 8 ? "bg-gradient-to-br from-blue-600 to-blue-800" : "bg-gradient-to-br from-cyan-600 to-cyan-800"
                  }`}>{player.number}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-foreground truncate">{player.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scene Controls */}
          <div className="rounded-xl bg-card border border-border p-4">
            <div className="flex items-center gap-2 mb-4">
              <Sliders className="w-4 h-4 text-primary" /><h4 className="text-foreground text-[14px]">Controles de Escena</h4>
            </div>
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-muted-foreground">Densidad del Publico</span>
                  <span className="text-[12px] text-primary">{crowdDensity}%</span>
                </div>
                <input type="range" min="0" max="100" value={crowdDensity} onChange={(e) => setCrowdDensity(Number(e.target.value))} className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-muted-foreground">Realismo de Jugadores</span>
                  <span className="text-[12px] text-accent">{playerRealism}%</span>
                </div>
                <input type="range" min="0" max="100" value={playerRealism} onChange={(e) => setPlayerRealism(Number(e.target.value))} className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-accent" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-muted-foreground">Hora del Dia</span>
                  <span className="text-[12px] text-amber-400">{lightingTime}%</span>
                </div>
                <input type="range" min="0" max="100" value={lightingTime} onChange={(e) => setLightingTime(Number(e.target.value))} className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-amber-400" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-muted-foreground">Mostrar Entrenador</span>
                <button onClick={() => setShowCoachOverlay(!showCoachOverlay)} className={`w-10 h-5 rounded-full transition-all ${showCoachOverlay ? "bg-primary" : "bg-secondary"}`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${showCoachOverlay ? "translate-x-5.5" : "translate-x-0.5"}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="rounded-xl bg-card border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <Film className="w-4 h-4 text-primary" /><h4 className="text-foreground text-[14px]">Configuracion de Salida</h4>
            </div>
            <div className="space-y-2">
              {[
                { label: "Resolucion", value: "4K (3840x2160)" },
                { label: "FPS", value: "60 fps" },
                { label: "Formato", value: "MP4 / H.265" },
                { label: "Jugadores", value: "15 vs 15 Rugby" },
                { label: "Escala", value: "1:1 Real" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                  <span className="text-[12px] text-muted-foreground">{item.label}</span>
                  <span className={`text-[12px] ${item.label === "Escala" ? "text-primary" : "text-foreground"}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20 p-4">
            <h4 className="text-foreground text-[14px] mb-2">Acciones Rapidas</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Move3D, label: "Rotar Campo", color: "text-primary" },
                { icon: Image, label: "Captura", color: "text-accent" },
                { icon: RotateCcw, label: "Resetear", color: "text-blue-400" },
                { icon: Share2, label: "Compartir", color: "text-amber-400" },
              ].map((a) => (
                <button key={a.label} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all">
                  <a.icon className={`w-5 h-5 ${a.color}`} />
                  <span className="text-[11px] text-muted-foreground">{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}