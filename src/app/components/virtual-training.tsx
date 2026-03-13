import { useState, useRef, useEffect, useCallback } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize2,
  MessageSquare,
  Users,
  Move,
  ArrowRight,
  CircleDot,
  Pencil,
  Type,
  Undo2,
  Trash2,
  Download,
  Share2,
  Eye,
  Layers,
  Target,
  Shield,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useUser } from "./user-context";

type Tool = "move" | "arrow" | "circle" | "draw" | "text";
type Annotation = {
  id: number;
  type: Tool;
  x: number;
  y: number;
  color: string;
  text?: string;
};

// Rugby 15s positions
const rugbyPlayers = [
  { id: 1, name: "Pilar Izq", x: 15, y: 82, team: "A", pos: "1" },
  { id: 2, name: "Hooker", x: 20, y: 82, team: "A", pos: "2" },
  { id: 3, name: "Pilar Der", x: 25, y: 82, team: "A", pos: "3" },
  { id: 4, name: "2da Linea", x: 18, y: 72, team: "A", pos: "4" },
  { id: 5, name: "2da Linea", x: 24, y: 72, team: "A", pos: "5" },
  { id: 6, name: "Ala Izq", x: 12, y: 62, team: "A", pos: "6" },
  { id: 7, name: "Ala Der", x: 28, y: 62, team: "A", pos: "7" },
  { id: 8, name: "N8", x: 20, y: 62, team: "A", pos: "8" },
  { id: 9, name: "Medio Scrum", x: 30, y: 55, team: "A", pos: "9" },
  { id: 10, name: "Apertura", x: 38, y: 48, team: "A", pos: "10" },
  { id: 11, name: "Wing Izq", x: 8, y: 35, team: "A", pos: "11" },
  { id: 12, name: "1er Centro", x: 45, y: 40, team: "A", pos: "12" },
  { id: 13, name: "2do Centro", x: 55, y: 35, team: "A", pos: "13" },
  { id: 14, name: "Wing Der", x: 90, y: 32, team: "A", pos: "14" },
  { id: 15, name: "Fullback", x: 50, y: 20, team: "A", pos: "15" },
  // Opponents
  { id: 16, name: "Oponente", x: 65, y: 50, team: "B", pos: "" },
  { id: 17, name: "Oponente", x: 75, y: 55, team: "B", pos: "" },
  { id: 18, name: "Oponente", x: 60, y: 60, team: "B", pos: "" },
  { id: 19, name: "Oponente", x: 80, y: 45, team: "B", pos: "" },
  { id: 20, name: "Oponente", x: 70, y: 40, team: "B", pos: "" },
  // Ball
  { id: 21, name: "Balon", x: 32, y: 58, team: "ball", pos: "" },
];

const timelineMarkers = [
  { time: "01:30", label: "Formacion de Scrum" },
  { time: "04:00", label: "Salida del 9 al 10" },
  { time: "06:15", label: "Pase skip al 13" },
  { time: "09:00", label: "Ruck - Limpieza" },
  { time: "11:45", label: "Lineout en 22" },
  { time: "14:30", label: "Maul avanzando" },
  { time: "17:00", label: "Try - Apoyo del wing" },
];

export function VirtualTraining() {
  const { currentUser } = useUser();
  const isCoach = currentUser?.role === "coach";

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedTool, setSelectedTool] = useState<Tool>("move");
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [selectedColor, setSelectedColor] = useState("#00d4aa");
  const [showOverlay, setShowOverlay] = useState(true);
  const [mobilePanel, setMobilePanel] = useState<"field" | "chat" | "students">("field");
  const fieldRef = useRef<HTMLDivElement>(null);

  const totalDuration = 1200;
  const progress = (currentTime / totalDuration) * 100;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((t) => {
        if (t >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return t + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleFieldClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (selectedTool === "move" || !fieldRef.current || !isCoach) return;
      const rect = fieldRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setAnnotations((prev) => [
        ...prev,
        { id: Date.now(), type: selectedTool, x, y, color: selectedColor, text: selectedTool === "text" ? "Nota" : undefined },
      ]);
    },
    [selectedTool, selectedColor, isCoach]
  );

  const tools: { id: Tool; icon: React.ElementType; label: string }[] = [
    { id: "move", icon: Move, label: "Mover" },
    { id: "arrow", icon: ArrowRight, label: "Flecha" },
    { id: "circle", icon: CircleDot, label: "Zona" },
    { id: "draw", icon: Pencil, label: "Dibujar" },
    { id: "text", icon: Type, label: "Texto" },
  ];

  const colors = ["#00d4aa", "#7c3aed", "#3b82f6", "#f59e0b", "#ef4444", "#ffffff"];

  const connectedStudents = [
    { name: "Martin Lopez", pos: "Fullback (15)", online: true },
    { name: "Sofia Garcia", pos: "Fly-half (10)", online: true },
    { name: "Lucas Fernandez", pos: "Hooker (2)", online: true },
    { name: "Valentina Ruiz", pos: "Wing (11)", online: true },
    { name: "Mateo Diaz", pos: "Lock (4)", online: true },
    { name: "Camila Torres", pos: "Scrum-half (9)", online: true },
    { name: "Santiago Mora", pos: "Flanker (7)", online: true },
    { name: "Isabella Cruz", pos: "Centre (13)", online: false },
    { name: "Tomas Alvarez", pos: "Number 8", online: false },
    { name: "Julieta Romero", pos: "Prop (1)", online: true },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[12px] text-red-400 uppercase tracking-wider">
              Sesion en curso
            </span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full ${isCoach ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"}`}>
              {isCoach ? "Modo Entrenador" : "Modo Alumno"}
            </span>
          </div>
          <h1 className="text-foreground text-[18px] sm:text-[24px]">Scrum - Tecnica de Empuje</h1>
          <p className="text-muted-foreground text-[12px] sm:text-[14px] mt-1">
            Entrenador: Carlos Rodriguez | {connectedStudents.filter(s => s.online).length} conectados | Rugby XV
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isCoach && (
            <>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all">
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline text-[14px]">Compartir</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline text-[14px]">Exportar</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Panel Switcher */}
      <div className="xl:hidden flex p-1 rounded-xl bg-card border border-border">
        <button
          onClick={() => setMobilePanel("field")}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
            mobilePanel === "field" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <Layers className="w-4 h-4" />
          Campo
        </button>
        <button
          onClick={() => setMobilePanel("chat")}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
            mobilePanel === "chat" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
        <button
          onClick={() => setMobilePanel("students")}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
            mobilePanel === "students" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <Users className="w-4 h-4" />
          Alumnos
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4">
        {/* Main Field Area - always visible on desktop, tab-controlled on mobile */}
        <div className={`space-y-3 sm:space-y-4 ${mobilePanel !== "field" ? "hidden xl:block" : ""}`}>
          {/* Toolbar - only full for coach */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-2 sm:p-3 rounded-xl bg-card border border-border">
            {isCoach ? (
              <>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary">
                  {tools.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => setSelectedTool(tool.id)}
                      className={`p-2 rounded-lg transition-all ${
                        selectedTool === tool.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      title={tool.label}
                    >
                      <tool.icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-1">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`w-6 h-6 rounded-full border-2 transition-all ${
                        selectedColor === c ? "border-foreground scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div className="w-px h-6 bg-border" />
                <button onClick={() => setAnnotations((a) => a.slice(0, -1))} className="p-2 text-muted-foreground hover:text-foreground"><Undo2 className="w-4 h-4" /></button>
                <button onClick={() => setAnnotations([])} className="p-2 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
              </>
            ) : (
              <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <Eye className="w-4 h-4 text-accent" />
                <span>Modo visualizacion - El entrenador controla las anotaciones</span>
              </div>
            )}
            <div className="flex-1" />
            <button
              onClick={() => setShowOverlay(!showOverlay)}
              className={`p-2 rounded-lg transition-all ${showOverlay ? "text-primary" : "text-muted-foreground"}`}
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {/* Rugby Field */}
          <div
            ref={fieldRef}
            onClick={handleFieldClick}
            className={`relative aspect-[16/10] rounded-2xl overflow-hidden border border-border select-none ${isCoach ? "cursor-crosshair" : "cursor-default"}`}
            style={{
              background: "linear-gradient(180deg, #1a5c2e 0%, #1e6b35 20%, #1a5c2e 40%, #1e6b35 60%, #1a5c2e 80%, #1e6b35 100%)",
            }}
          >
            {/* Rugby Field Lines SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 625" fill="none">
              {/* Boundary */}
              <rect x="40" y="20" width="920" height="585" stroke="rgba(255,255,255,0.35)" strokeWidth="2" fill="none" />
              {/* Try lines */}
              <line x1="120" y1="20" x2="120" y2="605" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
              <line x1="880" y1="20" x2="880" y2="605" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
              {/* Dead ball lines */}
              <line x1="40" y1="20" x2="40" y2="605" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              <line x1="960" y1="20" x2="960" y2="605" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              {/* 22m lines */}
              <line x1="250" y1="20" x2="250" y2="605" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="8 4" />
              <line x1="750" y1="20" x2="750" y2="605" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="8 4" />
              {/* Half way */}
              <line x1="500" y1="20" x2="500" y2="605" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
              {/* 10m lines */}
              <line x1="380" y1="20" x2="380" y2="605" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="6 6" />
              <line x1="620" y1="20" x2="620" y2="605" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="6 6" />
              {/* Center circle for kickoff */}
              <circle cx="500" cy="312" r="4" fill="rgba(255,255,255,0.5)" />
              {/* Goal posts - left */}
              <line x1="120" y1="285" x2="120" y2="340" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
              <line x1="115" y1="285" x2="125" y2="285" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              <line x1="115" y1="340" x2="125" y2="340" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              {/* Goal posts - right */}
              <line x1="880" y1="285" x2="880" y2="340" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
              <line x1="875" y1="285" x2="885" y2="285" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              <line x1="875" y1="340" x2="885" y2="340" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              {/* Labels */}
              <text x="80" y="615" fill="rgba(255,255,255,0.25)" fontSize="12">In-goal</text>
              <text x="170" y="615" fill="rgba(255,255,255,0.25)" fontSize="12">22m</text>
              <text x="490" y="615" fill="rgba(255,255,255,0.25)" fontSize="12">50m</text>
              <text x="730" y="615" fill="rgba(255,255,255,0.25)" fontSize="12">22m</text>
              <text x="890" y="615" fill="rgba(255,255,255,0.25)" fontSize="12">In-goal</text>
            </svg>

            {/* Coach Video Overlay */}
            {showOverlay && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 w-[120px] sm:w-[180px] rounded-xl overflow-hidden border border-border shadow-2xl"
              >
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1750949630453-ec7af6e4e78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGNvYWNoJTIwdHJhaW5pbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMzI3NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Entrenador"
                    className="w-full h-[60px] sm:h-[100px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1.5 sm:p-2">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[9px] sm:text-[11px] text-white">Carlos Rodriguez</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rugby Players on field */}
            {rugbyPlayers.map((player) => (
              <motion.div
                key={player.id}
                className="absolute z-10"
                style={{
                  left: `${player.x}%`,
                  top: `${player.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                drag={isCoach && selectedTool === "move"}
                dragMomentum={false}
                whileHover={{ scale: 1.2 }}
              >
                {player.team === "ball" ? (
                  <div className="w-5 h-7 rounded-[40%] bg-amber-700 border-2 border-amber-500 shadow-lg rotate-45" title="Balon de Rugby" />
                ) : (
                  <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg border-2 ${
                        player.team === "A"
                          ? "bg-blue-600 border-blue-400"
                          : "bg-red-600 border-red-400"
                      }`}
                    >
                      {player.pos || "X"}
                    </div>
                    <span className="text-[8px] text-white bg-black/50 px-1 py-0.5 rounded-full whitespace-nowrap">
                      {player.name}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Annotations */}
            {annotations.map((ann) => (
              <div key={ann.id} className="absolute z-15 pointer-events-none" style={{ left: `${ann.x}%`, top: `${ann.y}%` }}>
                {ann.type === "arrow" && (
                  <svg width="120" height="60" className="-translate-x-1 -translate-y-1">
                    <defs><marker id={`ah-${ann.id}`} markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill={ann.color} /></marker></defs>
                    <line x1="5" y1="30" x2="100" y2="15" stroke={ann.color} strokeWidth="3" markerEnd={`url(#ah-${ann.id})`} />
                  </svg>
                )}
                {ann.type === "circle" && (
                  <div className="w-16 h-16 rounded-full -translate-x-8 -translate-y-8" style={{ borderColor: ann.color, backgroundColor: `${ann.color}15`, borderWidth: "3px", borderStyle: "solid" }} />
                )}
                {ann.type === "draw" && (
                  <div className="w-3 h-3 rounded-full -translate-x-1.5 -translate-y-1.5" style={{ backgroundColor: ann.color }} />
                )}
                {ann.type === "text" && (
                  <div className="text-[12px] px-2 py-1 rounded bg-black/60 -translate-x-1/2 -translate-y-1/2" style={{ color: ann.color }}>{ann.text}</div>
                )}
              </div>
            ))}

            {/* Tactical arrows */}
            <svg className="absolute inset-0 w-full h-full z-5 pointer-events-none">
              <defs>
                <marker id="arrowMain" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#00d4aa" opacity="0.6" />
                </marker>
              </defs>
              <line x1="30%" y1="55%" x2="38%" y2="48%" stroke="#00d4aa" strokeWidth="2" strokeDasharray="6 3" opacity="0.5" markerEnd="url(#arrowMain)" />
              <line x1="38%" y1="48%" x2="45%" y2="40%" stroke="#00d4aa" strokeWidth="2" strokeDasharray="6 3" opacity="0.5" markerEnd="url(#arrowMain)" />
              <line x1="45%" y1="40%" x2="55%" y2="35%" stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 3" opacity="0.5" />
            </svg>
          </div>

          {/* Timeline */}
          <div className="rounded-xl bg-card border border-border p-3 sm:p-4 space-y-3">
            <div className="relative">
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setCurrentTime(Math.floor(((e.clientX - rect.left) / rect.width) * totalDuration));
                }}
              >
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              {timelineMarkers.map((marker) => {
                const [m, s] = marker.time.split(":").map(Number);
                const pos = ((m * 60 + s) / totalDuration) * 100;
                return (
                  <div key={marker.time} className="absolute top-0 -translate-x-1/2 group" style={{ left: `${pos}%` }}>
                    <div className="w-2 h-2 rounded-full bg-accent -translate-y-[1px] cursor-pointer" />
                    <div className="hidden group-hover:block absolute bottom-4 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-[11px] px-2 py-1 rounded-lg whitespace-nowrap shadow-lg border border-border">
                      {marker.time} - {marker.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <button onClick={() => setCurrentTime(Math.max(0, currentTime - 10))} className="text-muted-foreground hover:text-foreground"><SkipBack className="w-4 h-4" /></button>
                <button onClick={() => setIsPlaying(!isPlaying)} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90">
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button onClick={() => setCurrentTime(Math.min(totalDuration, currentTime + 10))} className="text-muted-foreground hover:text-foreground"><SkipForward className="w-4 h-4" /></button>
                <span className="text-[11px] sm:text-[13px] text-muted-foreground ml-1 sm:ml-2">{formatTime(currentTime)} / {formatTime(totalDuration)}</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Volume2 className="w-4 h-4 text-muted-foreground hidden sm:block" />
                <div className="w-20 h-1 bg-secondary rounded-full hidden md:block"><div className="w-3/4 h-full bg-primary rounded-full" /></div>
                <button className="text-muted-foreground hover:text-foreground"><Maximize2 className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {timelineMarkers.map((marker) => (
                <button
                  key={marker.time}
                  onClick={() => {
                    const [m, s] = marker.time.split(":").map(Number);
                    setCurrentTime(m * 60 + s);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-[12px] text-muted-foreground hover:text-foreground whitespace-nowrap transition-all"
                >
                  <Target className="w-3 h-3 text-accent" />
                  {marker.time} - {marker.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - always visible desktop, tab on mobile */}
        <div className={`space-y-4 ${mobilePanel === "field" ? "hidden xl:block" : ""}`}>
          {/* Connected Students */}
          <div className={`rounded-xl bg-card border border-border p-4 ${mobilePanel === "chat" ? "hidden xl:block" : ""}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <h4 className="text-foreground text-[14px]">Alumnos ({connectedStudents.length})</h4>
              </div>
              <span className="text-[11px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {connectedStudents.filter(s => s.online).length} en linea
              </span>
            </div>
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              {connectedStudents.map((s) => (
                <div key={s.name} className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary/50 transition-all">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center text-[10px] text-foreground">
                    {s.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[12px] text-foreground block truncate">{s.name}</span>
                    <span className="text-[10px] text-muted-foreground">{s.pos}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${s.online ? "bg-primary" : "bg-muted-foreground/40"}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className={`rounded-xl bg-card border border-border p-4 flex flex-col ${mobilePanel === "students" ? "hidden xl:block" : ""}`}>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-4 h-4 text-primary" />
              <h4 className="text-foreground text-[14px]">Chat en Vivo</h4>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto flex-1 mb-3">
              {[
                { user: "Martin L.", msg: "Profesor, en el scrum el pilar debe bajar mas?", time: "02:15", isCoach: false },
                { user: "Entrenador", msg: "Exacto Martin, observa la posicion del cuerpo que marco en el campo", time: "02:18", isCoach: true },
                { user: "Sofia G.", msg: "El apertura recibe siempre detras del ruck?", time: "02:20", isCoach: false },
                { user: "Entrenador", msg: "Si Sofia, a 5 metros detras del ruck para tener tiempo de decision", time: "02:22", isCoach: true },
                { user: "Lucas F.", msg: "Y el hooker cuando lanza al lineout?", time: "02:25", isCoach: false },
              ].map((chat, i) => (
                <div key={i} className={`p-2 rounded-lg ${chat.isCoach ? "bg-primary/10 border border-primary/20" : "bg-secondary/50"}`}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className={`text-[11px] ${chat.isCoach ? "text-primary" : "text-muted-foreground"}`}>{chat.user}</span>
                    <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="text-[12px] text-foreground">{chat.msg}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="Escribe un mensaje..." className="flex-1 px-3 py-2 rounded-lg bg-secondary text-[13px] text-foreground placeholder:text-muted-foreground border-none outline-none" />
              <button className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-[13px]">Enviar</button>
            </div>
          </div>

          {/* Session Notes */}
          <div className={`rounded-xl bg-card border border-border p-4 ${mobilePanel !== "field" ? "xl:block" : ""} ${mobilePanel === "chat" || mobilePanel === "students" ? "hidden xl:block" : ""}`}>
            <h4 className="text-foreground text-[14px] mb-2">Notas Tacticas - Rugby</h4>
            <div className="space-y-2">
              {[
                "Pack de forwards compacto en el scrum",
                "Medio scrum distribuye rapido al apertura",
                "Centros generan overlap en la linea",
                "Wings profundos para recibir kicks",
                "Fullback como ultimo defensor y contraataque",
              ].map((note) => (
                <div key={note} className="flex items-start gap-2 text-[12px] text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}