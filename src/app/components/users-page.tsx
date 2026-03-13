import { useState } from "react";
import {
  Users,
  Shield,
  GraduationCap,
  Search,
  Star,
  Calendar,
  BookOpen,
  Mail,
  ChevronRight,
  X,
  TrendingUp,
  Award,
  Target,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useUser, User } from "./user-context";

export function UsersPage() {
  const { allCoaches, allStudents, currentUser } = useUser();
  const [activeTab, setActiveTab] = useState<"coaches" | "students">(
    currentUser?.role === "student" ? "coaches" : "students"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProfile, setSelectedProfile] = useState<User | null>(null);

  const list = activeTab === "coaches" ? allCoaches : allStudents;
  const filtered = list.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.team?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.position?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const teams = [...new Set(allStudents.map((s) => s.team).filter(Boolean))];
  const [teamFilter, setTeamFilter] = useState<string | null>(null);

  const finalList = teamFilter
    ? filtered.filter((u) => u.team === teamFilter)
    : filtered;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-foreground text-[20px] sm:text-[24px]">Usuarios</h1>
        <p className="text-muted-foreground text-[12px] sm:text-[14px] mt-1">
          {allCoaches.length} entrenadores y {allStudents.length} alumnos en la
          plataforma
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-[20px] text-foreground">{allCoaches.length}</p>
            <p className="text-[11px] text-muted-foreground">Entrenadores</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-[20px] text-foreground">{allStudents.length}</p>
            <p className="text-[11px] text-muted-foreground">Alumnos</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Award className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-[20px] text-foreground">{teams.length}</p>
            <p className="text-[11px] text-muted-foreground">Equipos</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-[20px] text-foreground">
              {[...allCoaches, ...allStudents].reduce(
                (a, u) => a + (u.sessionsCount || 0),
                0
              )}
            </p>
            <p className="text-[11px] text-muted-foreground">Sesiones totales</p>
          </div>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-3">
        <div className="flex p-1 rounded-xl bg-card border border-border">
          <button
            onClick={() => {
              setActiveTab("coaches");
              setTeamFilter(null);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] transition-all ${
              activeTab === "coaches"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Shield className="w-4 h-4" />
            Entrenadores
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] transition-all ${
              activeTab === "students"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Alumnos
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre, equipo, posicion..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-[14px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Team Filters for students */}
      {activeTab === "students" && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setTeamFilter(null)}
            className={`px-3 py-1.5 rounded-lg text-[12px] transition-all ${
              !teamFilter
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Todos
          </button>
          {teams.map((team) => (
            <button
              key={team}
              onClick={() => setTeamFilter(team === teamFilter ? null : team!)}
              className={`px-3 py-1.5 rounded-lg text-[12px] transition-all ${
                teamFilter === team
                  ? "bg-accent text-accent-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {team}
            </button>
          ))}
        </div>
      )}

      {/* User Cards */}
      {activeTab === "coaches" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {finalList.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedProfile(user)}
              className="rounded-2xl border border-border bg-card p-5 hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-[20px] text-white shrink-0">
                  {user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-foreground truncate">{user.name}</h3>
                  <p className="text-[12px] text-primary">{user.team}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-[12px] text-foreground">
                      {user.rating}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-muted-foreground mb-4 line-clamp-2">
                {user.bio}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <BookOpen className="w-3 h-3" />
                  {user.sessionsCount} sesiones
                </div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  Desde {new Date(user.joinDate).toLocaleDateString("es-AR", { month: "short", year: "numeric" })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-3">
          {finalList.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelectedProfile(user)}
              className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-accent/30 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center text-[13px] text-white shrink-0">
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground text-[14px] truncate">{user.name}</p>
                <p className="text-[11px] text-accent">{user.position}</p>
                <p className="text-[11px] text-muted-foreground">{user.team}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[12px] text-foreground">
                  {user.sessionsCount}
                </p>
                <p className="text-[10px] text-muted-foreground">sesiones</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProfile(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[500px] rounded-2xl bg-card border border-border overflow-hidden"
            >
              {/* Header gradient */}
              <div
                className={`h-24 relative ${
                  selectedProfile.role === "coach"
                    ? "bg-gradient-to-r from-primary/30 to-accent/20"
                    : "bg-gradient-to-r from-accent/30 to-blue-500/20"
                }`}
              >
                <button
                  onClick={() => setSelectedProfile(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center text-white hover:bg-black/50 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-end gap-4 -mt-10 mb-4">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center text-[24px] text-white border-4 border-card shrink-0 ${
                      selectedProfile.role === "coach"
                        ? "bg-gradient-to-br from-primary to-primary/70"
                        : "bg-gradient-to-br from-accent to-accent/70"
                    }`}
                  >
                    {selectedProfile.avatar}
                  </div>
                  <div className="flex-1 min-w-0 pb-1">
                    <h2 className="text-foreground truncate">
                      {selectedProfile.name}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full ${
                          selectedProfile.role === "coach"
                            ? "bg-primary/20 text-primary"
                            : "bg-accent/20 text-accent"
                        }`}
                      >
                        {selectedProfile.role === "coach"
                          ? "Entrenador"
                          : "Alumno"}
                      </span>
                      <span className="text-[12px] text-muted-foreground">
                        {selectedProfile.sport}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-secondary/50">
                    <p className="text-[11px] text-muted-foreground mb-0.5">
                      Equipo
                    </p>
                    <p className="text-[13px] text-foreground">
                      {selectedProfile.team}
                    </p>
                  </div>
                  {selectedProfile.position && (
                    <div className="p-3 rounded-xl bg-secondary/50">
                      <p className="text-[11px] text-muted-foreground mb-0.5">
                        Posicion
                      </p>
                      <p className="text-[13px] text-foreground">
                        {selectedProfile.position}
                      </p>
                    </div>
                  )}
                  <div className="p-3 rounded-xl bg-secondary/50">
                    <p className="text-[11px] text-muted-foreground mb-0.5">
                      Sesiones
                    </p>
                    <p className="text-[13px] text-foreground">
                      {selectedProfile.sessionsCount}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/50">
                    <p className="text-[11px] text-muted-foreground mb-0.5">
                      Miembro desde
                    </p>
                    <p className="text-[13px] text-foreground">
                      {new Date(selectedProfile.joinDate).toLocaleDateString(
                        "es-AR",
                        { month: "long", year: "numeric" }
                      )}
                    </p>
                  </div>
                  {selectedProfile.rating && (
                    <div className="p-3 rounded-xl bg-secondary/50 col-span-2">
                      <p className="text-[11px] text-muted-foreground mb-0.5">
                        Rating
                      </p>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= Math.floor(selectedProfile.rating!)
                                ? "text-amber-400 fill-amber-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                        <span className="text-[13px] text-foreground ml-1">
                          {selectedProfile.rating}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {selectedProfile.bio && (
                  <div className="mb-4">
                    <p className="text-[11px] text-muted-foreground mb-1">Bio</p>
                    <p className="text-[13px] text-foreground">
                      {selectedProfile.bio}
                    </p>
                  </div>
                )}

                {/* Contact */}
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50 mb-4">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-[13px] text-foreground">
                    {selectedProfile.email}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedProfile(null)}
                  className="w-full py-2.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all text-[14px]"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}