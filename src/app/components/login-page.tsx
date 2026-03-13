import { useState } from "react";
import {
  Zap,
  GraduationCap,
  Shield,
  ChevronRight,
  Users,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useUser, coaches, students, User } from "./user-context";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type Step = "role" | "select" | "credentials";

export function LoginPage() {
  const { setCurrentUser, allCoaches, allStudents } = useUser();
  const [step, setStep] = useState<Step>("role");
  const [selectedRole, setSelectedRole] = useState<"coach" | "student" | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRoleSelect = (role: "coach" | "student") => {
    setSelectedRole(role);
    setStep("select");
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    setEmail(user.email);
    setStep("credentials");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      setCurrentUser(selectedUser);
    }
  };

  const goBack = () => {
    if (step === "credentials") {
      setStep("select");
      setSelectedUser(null);
      setPassword("");
    } else if (step === "select") {
      setStep("role");
      setSelectedRole(null);
    }
  };

  const userList = selectedRole === "coach" ? allCoaches : allStudents;

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Left side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1635356652380-edc3819d0a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHRlYW0lMjBwbGF5ZXJzJTIwc2NydW18ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Rugby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17]/90 via-[#0a0e17]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17]/80 via-transparent to-[#0a0e17]/30" />

        <div className="absolute bottom-0 left-0 right-0 p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white tracking-tight">SportVision</h2>
              <p className="text-[12px] text-white/60 tracking-widest uppercase">
                Rugby Pro Training
              </p>
            </div>
          </div>
          <h1 className="text-white text-[32px] tracking-tight mb-3">
            Entrenamiento Virtual
            <br />
            de Rugby Profesional
          </h1>
          <p className="text-white/70 text-[15px] max-w-[440px]">
            Plataforma de disertacion interactiva donde entrenadores explican
            movimientos tacticos directamente sobre el campo virtual, con
            produccion IA de escenarios 1:1.
          </p>

          <div className="flex gap-6 mt-8">
            {[
              { value: "3", label: "Entrenadores" },
              { value: "10", label: "Alumnos" },
              { value: "48+", label: "Sesiones" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-primary text-[24px]">{s.value}</p>
                <p className="text-[12px] text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Hero Banner */}
      <div className="lg:hidden relative h-[200px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1635356652380-edc3819d0a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHRlYW0lMjBwbGF5ZXJzJTIwc2NydW18ZW58MXx8fHwxNzczMzI3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Rugby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/40 via-[#0a0e17]/60 to-background" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-white text-[16px] tracking-tight">SportVision</h2>
              <p className="text-[9px] text-white/60 tracking-widest uppercase">
                Rugby Pro Training
              </p>
            </div>
          </div>
          <div className="flex gap-5 mt-2">
            {[
              { value: "3", label: "Entrenadores" },
              { value: "10", label: "Alumnos" },
              { value: "48+", label: "Sesiones" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-primary text-[18px]">{s.value}</p>
                <p className="text-[10px] text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-start lg:items-center justify-center p-4 pt-6 sm:p-6 lg:p-12">
        <div className="w-full max-w-[480px]">
          {/* Mobile logo - hidden since we have mobile hero */}
          {/* Desktop: already hidden by lg:hidden */}

          {step !== "role" && (
            <button
              onClick={goBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-[13px] mb-4 lg:mb-6 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver
            </button>
          )}

          <AnimatePresence mode="wait">
            {/* Step 1: Role Selection */}
            {step === "role" && (
              <motion.div
                key="role"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <h1 className="text-foreground mb-2">Bienvenido</h1>
                <p className="text-muted-foreground text-[15px] mb-8">
                  Selecciona tu rol para ingresar a la plataforma
                </p>

                <div className="space-y-3 sm:space-y-4">
                  <button
                    onClick={() => handleRoleSelect("coach")}
                    className="w-full group relative overflow-hidden p-4 sm:p-6 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all text-left active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex items-start gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                        <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-foreground mb-1">Soy Entrenador</h3>
                        <p className="text-[13px] text-muted-foreground">
                          Crea sesiones de entrenamiento, diserta sobre el campo
                          virtual, genera producciones IA con jugadores y publico.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Users className="w-3.5 h-3.5 text-primary" />
                          <span className="text-[12px] text-primary">
                            {allCoaches.length} entrenadores registrados
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors mt-2" />
                    </div>
                  </button>

                  <button
                    onClick={() => handleRoleSelect("student")}
                    className="w-full group relative overflow-hidden p-4 sm:p-6 rounded-2xl border border-border bg-card hover:border-accent/40 transition-all text-left active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex items-start gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-foreground mb-1">Soy Alumno</h3>
                        <p className="text-[13px] text-muted-foreground">
                          Accede a las sesiones pregrabadas, observa las tacticas
                          en el campo virtual e interactua con el entrenador.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Users className="w-3.5 h-3.5 text-accent" />
                          <span className="text-[12px] text-accent">
                            {allStudents.length} alumnos registrados
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors mt-2" />
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Select User */}
            {step === "select" && (
              <motion.div
                key="select"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  {selectedRole === "coach" ? (
                    <Shield className="w-5 h-5 text-primary" />
                  ) : (
                    <GraduationCap className="w-5 h-5 text-accent" />
                  )}
                  <h1 className="text-foreground">
                    {selectedRole === "coach"
                      ? "Selecciona tu perfil"
                      : "Selecciona tu perfil"}
                  </h1>
                </div>
                <p className="text-muted-foreground text-[14px] mb-6">
                  {selectedRole === "coach"
                    ? "Elige tu cuenta de entrenador para continuar"
                    : "Elige tu cuenta de alumno para continuar"}
                </p>

                <div className="space-y-2 max-h-[350px] sm:max-h-[420px] overflow-y-auto pr-1 -mx-1 px-1">
                  {userList.map((user, i) => (
                    <motion.button
                      key={user.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleUserSelect(user)}
                      className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-card/80 transition-all text-left group active:scale-[0.98]"
                    >
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[12px] sm:text-[14px] text-white shrink-0 ${
                          selectedRole === "coach"
                            ? "bg-gradient-to-br from-primary to-primary/70"
                            : "bg-gradient-to-br from-accent to-accent/70"
                        }`}
                      >
                        {user.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-foreground truncate">{user.name}</p>
                        <p className="text-[12px] text-muted-foreground truncate">
                          {user.email}
                        </p>
                        {user.position && (
                          <p className="text-[11px] text-accent mt-0.5">
                            {user.position} - {user.team}
                          </p>
                        )}
                        {user.role === "coach" && (
                          <p className="text-[11px] text-primary mt-0.5">
                            {user.team} - {user.sessionsCount} sesiones
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Credentials */}
            {step === "credentials" && selectedUser && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center gap-4 mb-8 p-4 rounded-xl bg-card border border-border">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-[16px] text-white shrink-0 ${
                      selectedUser.role === "coach"
                        ? "bg-gradient-to-br from-primary to-primary/70"
                        : "bg-gradient-to-br from-accent to-accent/70"
                    }`}
                  >
                    {selectedUser.avatar}
                  </div>
                  <div>
                    <p className="text-foreground">{selectedUser.name}</p>
                    <p className="text-[12px] text-muted-foreground">
                      {selectedUser.email}
                    </p>
                    <p className="text-[11px] text-primary mt-0.5">
                      {selectedUser.role === "coach" ? "Entrenador" : "Alumno"} -{" "}
                      {selectedUser.team}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-[13px] text-muted-foreground block mb-2">
                      Correo electronico
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[13px] text-muted-foreground block mb-2">
                      Contrasena
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Ingresa tu contrasena"
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-all pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-border bg-card accent-primary"
                      />
                      <span className="text-[12px] text-muted-foreground">
                        Recordarme
                      </span>
                    </label>
                    <button
                      type="button"
                      className="text-[12px] text-primary hover:underline"
                    >
                      Olvidaste tu contrasena?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-all"
                  >
                    Ingresar a la plataforma
                  </button>

                  <p className="text-[11px] text-center text-muted-foreground mt-4">
                    Demo: cualquier contrasena funciona
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}