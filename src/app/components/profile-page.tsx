import {
  Shield,
  GraduationCap,
  Mail,
  Calendar,
  BookOpen,
  Star,
  Award,
  Target,
  TrendingUp,
  Clock,
  Edit3,
  Camera,
} from "lucide-react";
import { motion } from "motion/react";
import { useUser } from "./user-context";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const recentActivity = [
  { action: "Completo sesion", detail: "Scrum - Tecnica de Empuje", time: "Hace 2h" },
  { action: "Vio disertacion", detail: "Defensa en Linea de 3/4", time: "Hace 5h" },
  { action: "Interactuo en chat", detail: "Tactica de Lineout", time: "Ayer" },
  { action: "Descargo material", detail: "Contraataque desde Ruck", time: "Hace 2 dias" },
];

export function ProfilePage() {
  const { currentUser } = useUser();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-muted-foreground">No has iniciado sesion</p>
      </div>
    );
  }

  const isCoach = currentUser.role === "coach";

  return (
    <div className="space-y-4 sm:space-y-6 max-w-4xl mx-auto">
      {/* Profile Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card overflow-hidden"
      >
        {/* Banner */}
        <div className="relative h-24 sm:h-36">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1609182735477-55318c15b8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMGZpZWxkJTIwcGl0Y2glMjBncmVlbnxlbnwxfHx8fDE3NzMzMjc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Rugby field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          <button className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-sm text-white text-[12px] hover:bg-black/60 transition-all">
            <Edit3 className="w-3 h-3" />
            Editar perfil
          </button>
        </div>

        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 -mt-12">
            <div className="relative">
              <div
                className={`w-24 h-24 rounded-2xl flex items-center justify-center text-[30px] text-white border-4 border-card ${
                  isCoach
                    ? "bg-gradient-to-br from-primary to-primary/60"
                    : "bg-gradient-to-br from-accent to-accent/60"
                }`}
              >
                {currentUser.avatar}
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center">
                <Camera className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
            <div className="flex-1 pt-2 sm:pt-8">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-foreground">{currentUser.name}</h1>
                <span
                  className={`text-[12px] px-3 py-1 rounded-full ${
                    isCoach
                      ? "bg-primary/15 text-primary border border-primary/20"
                      : "bg-accent/15 text-accent border border-accent/20"
                  }`}
                >
                  {isCoach ? (
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3 h-3" /> Entrenador
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="w-3 h-3" /> Alumno
                    </span>
                  )}
                </span>
              </div>
              <p className="text-[14px] text-muted-foreground mt-1">
                {currentUser.team} - {currentUser.sport}
              </p>
              {currentUser.position && (
                <p className="text-[13px] text-accent mt-0.5">
                  Posicion: {currentUser.position}
                </p>
              )}
            </div>
          </div>

          {currentUser.bio && (
            <p className="text-[14px] text-muted-foreground mt-4 p-4 rounded-xl bg-secondary/30">
              {currentUser.bio}
            </p>
          )}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <BookOpen className="w-5 h-5 text-primary mb-2" />
          <p className="text-[22px] text-foreground">{currentUser.sessionsCount}</p>
          <p className="text-[11px] text-muted-foreground">Sesiones</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <Clock className="w-5 h-5 text-blue-400 mb-2" />
          <p className="text-[22px] text-foreground">
            {Math.round((currentUser.sessionsCount || 0) * 0.75)}h
          </p>
          <p className="text-[11px] text-muted-foreground">Horas activas</p>
        </motion.div>
        {isCoach && currentUser.rating && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-xl bg-card border border-border"
          >
            <Star className="w-5 h-5 text-amber-400 mb-2" />
            <div className="flex items-center gap-1">
              <p className="text-[22px] text-foreground">{currentUser.rating}</p>
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            </div>
            <p className="text-[11px] text-muted-foreground">Rating</p>
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <TrendingUp className="w-5 h-5 text-primary mb-2" />
          <p className="text-[22px] text-foreground">+12%</p>
          <p className="text-[11px] text-muted-foreground">Progreso mensual</p>
        </motion.div>
      </div>

      {/* Info + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {/* Contact Info */}
        <div className="rounded-xl bg-card border border-border p-5">
          <h3 className="text-foreground mb-4">Informacion Personal</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-[11px] text-muted-foreground">Email</p>
                <p className="text-[13px] text-foreground">{currentUser.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
              <Award className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-[11px] text-muted-foreground">Equipo</p>
                <p className="text-[13px] text-foreground">{currentUser.team}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
              <Target className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-[11px] text-muted-foreground">Deporte</p>
                <p className="text-[13px] text-foreground">{currentUser.sport}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-[11px] text-muted-foreground">Miembro desde</p>
                <p className="text-[13px] text-foreground">
                  {new Date(currentUser.joinDate).toLocaleDateString("es-AR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl bg-card border border-border p-5">
          <h3 className="text-foreground mb-4">Actividad Reciente</h3>
          <div className="space-y-3">
            {recentActivity.map((act, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30"
              >
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-[13px] text-foreground">{act.action}</p>
                  <p className="text-[12px] text-muted-foreground">{act.detail}</p>
                </div>
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                  {act.time}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}