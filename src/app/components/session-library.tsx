import { useState } from "react";
import {
  Search,
  Grid3X3,
  List,
  Play,
  Clock,
  Users,
  Calendar,
  Star,
  MoreVertical,
  Download,
  Share2,
  Trash2,
  Eye,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useUser } from "./user-context";

const sessions = [
  {
    id: 1,
    title: "Scrum - Tecnica de Empuje y Posicionamiento",
    coach: "Carlos Rodriguez",
    duration: "45 min",
    students: 10,
    views: 1240,
    date: "2026-03-10",
    rating: 4.9,
    tags: ["Scrum", "Forwards", "Avanzado"],
    thumbnail: "https://images.unsplash.com/photo-1635356652380-edc3819d0a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHRlYW0lMjBwbGF5ZXJzJTIwc2NydW18ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "training",
  },
  {
    id: 2,
    title: "Lineout - Lanzamiento, Elevacion y Variantes",
    coach: "Juan Martinez",
    duration: "40 min",
    students: 8,
    views: 980,
    date: "2026-03-08",
    rating: 4.8,
    tags: ["Lineout", "Forwards", "Intermedio"],
    thumbnail: "https://images.unsplash.com/photo-1615288668751-0f04abd008fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHBsYXllciUyMGFjdGlvbiUyMHRhY2tsZXxlbnwxfHx8fDE3NzMzMjc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "training",
  },
  {
    id: 3,
    title: "Defensa en Linea - Tackle y Ruck",
    coach: "Maria Gonzalez",
    duration: "50 min",
    students: 10,
    views: 1100,
    date: "2026-03-06",
    rating: 4.7,
    tags: ["Defensa", "Tackle", "Basico"],
    thumbnail: "https://images.unsplash.com/photo-1609182735477-55318c15b8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGZpZWxkJTIwcGl0Y2glMjBncmVlbnxlbnwxfHx8fDE3NzMzMjc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "training",
  },
  {
    id: 4,
    title: "Produccion IA - Estadio Rugby Completo",
    coach: "Carlos Rodriguez",
    duration: "60 min",
    students: 0,
    views: 2100,
    date: "2026-03-05",
    rating: 4.95,
    tags: ["IA", "Produccion", "1:1"],
    thumbnail: "https://images.unsplash.com/photo-1760163506380-2be2a2f8bf0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHN0YWRpdW0lMjBjcm93ZCUyMGZhbnN8ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "production",
  },
  {
    id: 5,
    title: "Contraataque desde Ruck - Backs al Espacio",
    coach: "Maria Gonzalez",
    duration: "35 min",
    students: 9,
    views: 890,
    date: "2026-03-03",
    rating: 4.6,
    tags: ["Ataque", "Backs", "Avanzado"],
    thumbnail: "https://images.unsplash.com/photo-1750949630453-ec7af6e4e78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGNvYWNoJTIwdHJhaW5pbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMzI3NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "training",
  },
  {
    id: 6,
    title: "Maul - Avance Colectivo y Apoyo",
    coach: "Juan Martinez",
    duration: "42 min",
    students: 10,
    views: 760,
    date: "2026-03-01",
    rating: 4.75,
    tags: ["Maul", "Forwards", "Intermedio"],
    thumbnail: "https://images.unsplash.com/photo-1674748597421-2d77b9ca5084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHRyYWluaW5nJTIwaW5kb29yJTIwZ3ltfGVufDF8fHx8MTc3MzMyNzY3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    type: "training",
  },
];

const filterTabs = ["Todas", "Entrenamiento", "Produccion IA", "Favoritas"];

export function SessionLibrary() {
  const { currentUser } = useUser();
  const isCoach = currentUser?.role === "coach";
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const filteredSessions = sessions.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.coach.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter =
      activeFilter === "Todas" ||
      (activeFilter === "Entrenamiento" && s.type === "training") ||
      (activeFilter === "Produccion IA" && s.type === "production") ||
      activeFilter === "Favoritas";
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-foreground text-[20px] sm:text-[24px]">Biblioteca de Rugby</h1>
          <p className="text-muted-foreground text-[12px] sm:text-[14px] mt-1">
            {sessions.length} sesiones pregrabadas de rugby disponibles
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>{sessions.reduce((a, s) => a + s.views, 0).toLocaleString()} visualizaciones</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label: "Sesiones Rugby", value: sessions.length.toString(), icon: BookOpen, color: "text-primary" },
          { label: "Entrenadores", value: "3", icon: Users, color: "text-accent" },
          { label: "Horas Contenido", value: "4.5", icon: Clock, color: "text-blue-400" },
          { label: "Rating Promedio", value: "4.8", icon: Star, color: "text-amber-400" },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <div>
              <p className="text-[18px] text-foreground">{stat.value}</p>
              <p className="text-[11px] text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar: scrum, lineout, tackle, backs..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-[14px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-lg bg-card border border-border">
            <button onClick={() => setViewMode("grid")} className={`p-2 rounded-md transition-all ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><Grid3X3 className="w-4 h-4" /></button>
            <button onClick={() => setViewMode("list")} className={`p-2 rounded-md transition-all ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><List className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterTabs.map((tab) => (
          <button key={tab} onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-xl text-[13px] whitespace-nowrap transition-all ${
              activeFilter === tab ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}>{tab}</button>
        ))}
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSessions.map((session, i) => (
            <motion.div key={session.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="group rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/30 transition-all cursor-pointer">
              <div className="relative h-[160px] overflow-hidden">
                <ImageWithFallback src={session.thumbnail} alt={session.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                    <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                  </div>
                </div>
                <div className="absolute top-2 left-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${session.type === "production" ? "bg-accent/80 text-white" : "bg-primary/80 text-primary-foreground"}`}>
                    {session.type === "production" ? "IA 1:1" : "Rugby Training"}
                  </span>
                </div>
                <div className="absolute top-2 right-2 text-[11px] text-white bg-black/60 px-2 py-0.5 rounded-full">{session.duration}</div>
              </div>
              <div className="p-4">
                <h4 className="text-foreground text-[14px] mb-1 line-clamp-1">{session.title}</h4>
                <p className="text-[12px] text-muted-foreground mb-3">{session.coach}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{session.views}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{session.students}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-[11px] text-foreground">{session.rating}</span>
                  </div>
                </div>
                <div className="flex gap-1 mt-3 flex-wrap">
                  {session.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredSessions.map((session, i) => (
            <motion.div key={session.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-3 rounded-xl border border-border bg-card hover:border-primary/20 transition-all cursor-pointer group">
              <div className="relative w-[120px] h-[70px] rounded-lg overflow-hidden shrink-0">
                <ImageWithFallback src={session.thumbnail} alt={session.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
                <span className="absolute bottom-1 right-1 text-[9px] text-white bg-black/70 px-1.5 py-0.5 rounded">{session.duration}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-[14px] text-foreground truncate">{session.title}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${session.type === "production" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"}`}>
                    {session.type === "production" ? "IA" : "Rugby"}
                  </span>
                </div>
                <p className="text-[12px] text-muted-foreground">{session.coach}</p>
                <div className="flex items-center gap-3 mt-1 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{session.views}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{session.students}</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" />{session.rating}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{session.date}</span>
                </div>
              </div>
              <div className="relative">
                <button onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === session.id ? null : session.id); }} className="p-2 text-muted-foreground hover:text-foreground">
                  <MoreVertical className="w-4 h-4" />
                </button>
                {openMenu === session.id && (
                  <div className="absolute right-0 top-10 w-40 bg-popover border border-border rounded-xl shadow-xl z-20 overflow-hidden">
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-foreground hover:bg-secondary"><Play className="w-3 h-3" /> Reproducir</button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-foreground hover:bg-secondary"><Download className="w-3 h-3" /> Descargar</button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-foreground hover:bg-secondary"><Share2 className="w-3 h-3" /> Compartir</button>
                    {isCoach && <button className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-destructive hover:bg-secondary"><Trash2 className="w-3 h-3" /> Eliminar</button>}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}