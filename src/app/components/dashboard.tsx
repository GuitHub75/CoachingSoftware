import {
  Play,
  Users,
  Video,
  TrendingUp,
  Clock,
  ChevronRight,
  Sparkles,
  MonitorPlay,
  CalendarDays,
  ArrowUpRight,
  Shield,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useUser } from "./user-context";

const coachStats = [
  {
    label: "Sesiones Activas",
    value: "12",
    change: "+3",
    icon: Video,
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    label: "Alumnos Conectados",
    value: "10",
    change: "+2",
    icon: Users,
    color: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    label: "Horas Disertadas",
    value: "36",
    change: "+5h",
    icon: Clock,
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400",
  },
  {
    label: "Rating General",
    value: "4.9",
    change: "+0.2",
    icon: TrendingUp,
    color: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-400",
  },
];

const studentStats = [
  {
    label: "Sesiones Completadas",
    value: "18",
    change: "+4",
    icon: Video,
    color: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    label: "Horas de Estudio",
    value: "13.5",
    change: "+2h",
    icon: Clock,
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400",
  },
  {
    label: "Entrenadores",
    value: "3",
    change: "",
    icon: Shield,
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    label: "Progreso",
    value: "72%",
    change: "+8%",
    icon: TrendingUp,
    color: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-400",
  },
];

const recentSessions = [
  {
    id: 1,
    title: "Scrum - Tecnica de Empuje y Posicionamiento",
    coach: "Carlos Rodriguez",
    duration: "45 min",
    students: 10,
    status: "live",
  },
  {
    id: 2,
    title: "Lineout - Lanzamiento y Elevacion",
    coach: "Juan Martinez",
    duration: "40 min",
    students: 8,
    status: "scheduled",
  },
  {
    id: 3,
    title: "Defensa en Linea de 3/4 - Tackle",
    coach: "Maria Gonzalez",
    duration: "50 min",
    students: 10,
    status: "completed",
  },
  {
    id: 4,
    title: "Contraataque desde Ruck - Backs en Movimiento",
    coach: "Carlos Rodriguez",
    duration: "35 min",
    students: 9,
    status: "live",
  },
];

const statusColors: Record<string, string> = {
  live: "bg-red-500/20 text-red-400",
  scheduled: "bg-amber-500/20 text-amber-400",
  completed: "bg-primary/20 text-primary",
};

const statusLabels: Record<string, string> = {
  live: "En Vivo",
  scheduled: "Programada",
  completed: "Completada",
};

export function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const isCoach = currentUser?.role === "coach";
  const stats = isCoach ? coachStats : studentStats;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {isCoach ? (
              <Shield className="w-4 h-4 text-primary" />
            ) : (
              <GraduationCap className="w-4 h-4 text-accent" />
            )}
            <span
              className={`text-[12px] uppercase tracking-wider ${
                isCoach ? "text-primary" : "text-accent"
              }`}
            >
              {isCoach ? "Panel Entrenador" : "Panel Alumno"}
            </span>
          </div>
          <h1 className="text-foreground text-[20px] sm:text-[24px]">
            Hola, {currentUser?.name?.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground text-[12px] sm:text-[14px] mt-1">
            {isCoach
              ? "Gestiona tus sesiones de entrenamiento virtual de rugby"
              : `${currentUser?.position} - ${currentUser?.team}`}
          </p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={() => navigate("/training")}
            className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all text-[13px] sm:text-[14px]"
          >
            <MonitorPlay className="w-4 h-4" />
            {isCoach ? "Nueva Sesion" : "Ver Sesion"}
          </button>
          {isCoach && (
            <button
              onClick={() => navigate("/production")}
              className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 transition-all text-[13px] sm:text-[14px]"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Produccion IA</span>
              <span className="sm:hidden">IA</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-5"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-50`}
            />
            <div className="relative">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                {stat.change && (
                  <span className="text-[12px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-[22px] sm:text-[28px] text-foreground tracking-tight">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-[13px] text-muted-foreground mt-1">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Quick Actions */}
        <div className="xl:col-span-1 space-y-3 sm:space-y-4">
          <h3 className="text-foreground text-[16px] sm:text-[18px]">Acceso Rapido</h3>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate("/training")}
            className="group cursor-pointer relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/30 transition-all"
          >
            <div className="relative h-40 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1609182735477-55318c15b8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGZpZWxkJTIwcGl0Y2glMjBncmVlbnxlbnwxfHx8fDE3NzMzMjc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Campo de rugby"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-4 h-4 text-primary fill-primary" />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <MonitorPlay className="w-4 h-4 text-primary" />
                <span className="text-[12px] text-primary uppercase tracking-wider">
                  Sala Virtual
                </span>
              </div>
              <p className="text-foreground">Disertacion Interactiva</p>
              <p className="text-[13px] text-muted-foreground mt-1">
                {isCoach
                  ? "Explica movimientos tacticos sobre el campo virtual de rugby"
                  : "Observa las instrucciones del entrenador sobre el campo virtual"}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => navigate(isCoach ? "/production" : "/library")}
            className="group cursor-pointer relative overflow-hidden rounded-2xl border border-border bg-card hover:border-accent/30 transition-all"
          >
            <div className="relative h-40 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760163506380-2be2a2f8bf0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHN0YWRpdW0lMjBjcm93ZCUyMGZhbnN8ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Estadio Rugby"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-accent" />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-[12px] text-accent uppercase tracking-wider">
                  {isCoach ? "Produccion IA" : "Biblioteca"}
                </span>
              </div>
              <p className="text-foreground">
                {isCoach ? "Escenario Virtual 1:1" : "Sesiones Grabadas"}
              </p>
              <p className="text-[13px] text-muted-foreground mt-1">
                {isCoach
                  ? "Genera escenarios con jugadores IA y publico virtual"
                  : "Accede a todas las sesiones pregrabadas de rugby"}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Recent Sessions */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground">Sesiones de Rugby</h3>
            <button
              onClick={() => navigate("/library")}
              className="text-[13px] text-primary flex items-center gap-1 hover:underline"
            >
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {recentSessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card hover:border-primary/20 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-foreground truncate">{session.title}</p>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap ${
                        statusColors[session.status]
                      }`}
                    >
                      {statusLabels[session.status]}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[13px] text-muted-foreground">
                      {session.coach}
                    </span>
                    <span className="text-[11px] text-muted-foreground/50">|</span>
                    <span className="text-[13px] text-muted-foreground">
                      Rugby
                    </span>
                    <span className="text-[11px] text-muted-foreground/50">|</span>
                    <span className="text-[13px] text-muted-foreground">
                      {session.duration}
                    </span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span className="text-[13px]">{session.students}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.div>
            ))}
          </div>

          {/* Upcoming */}
          <div className="mt-6 p-5 rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="flex items-center gap-3 mb-3">
              <CalendarDays className="w-5 h-5 text-primary" />
              <h4 className="text-foreground">Proximas Sesiones</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  time: "Hoy 18:00",
                  title: "Scrum - Tecnica avanzada de empuje",
                  coach: "C. Rodriguez",
                },
                {
                  time: "Manana 10:00",
                  title: "Lineout - Jugadas con movimiento",
                  coach: "J. Martinez",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border"
                >
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <div>
                    <p className="text-[13px] text-foreground">{s.title}</p>
                    <p className="text-[12px] text-muted-foreground">
                      {s.time} - {s.coach}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}