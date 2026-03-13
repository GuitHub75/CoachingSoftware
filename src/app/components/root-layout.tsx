import { Outlet, NavLink, useNavigate } from "react-router";
import {
  LayoutDashboard,
  MonitorPlay,
  Sparkles,
  Library,
  Zap,
  Users,
  User,
  LogOut,
  Shield,
  GraduationCap,
  ChevronDown,
  MoreHorizontal,
  X,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useUser } from "./user-context";

export function RootLayout() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const { currentUser, logout } = useUser();
  const navigate = useNavigate();

  const isCoach = currentUser?.role === "coach";

  const allNavItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/training", label: "Sala Virtual", icon: MonitorPlay },
    ...(isCoach
      ? [{ path: "/production", label: "Produccion IA", icon: Sparkles }]
      : []),
    { path: "/library", label: "Biblioteca", icon: Library },
    { path: "/users", label: "Usuarios", icon: Users },
    { path: "/profile", label: "Mi Perfil", icon: User },
  ];

  // Mobile: show first 4 tabs + "More" menu
  const mobileMainTabs = allNavItems.slice(0, 4);
  const mobileMoreTabs = allNavItems.slice(4);

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] border-r border-border bg-[#0f1520] fixed h-screen z-30">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-foreground tracking-tight">SportVision</h2>
            <p className="text-[11px] text-muted-foreground tracking-widest uppercase">
              Rugby Training
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 mt-4 space-y-1">
          {allNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[14px]">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Card at bottom */}
        <div className="p-3 mb-2">
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-all"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-[12px] text-white shrink-0 ${
                  isCoach
                    ? "bg-gradient-to-br from-primary to-primary/60"
                    : "bg-gradient-to-br from-accent to-accent/60"
                }`}
              >
                {currentUser?.avatar}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-[13px] text-foreground truncate">
                  {currentUser?.name}
                </p>
                <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                  {isCoach ? (
                    <>
                      <Shield className="w-3 h-3 text-primary" /> Entrenador
                    </>
                  ) : (
                    <>
                      <GraduationCap className="w-3 h-3 text-accent" /> Alumno
                    </>
                  )}
                </p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground transition-transform ${
                  userMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute bottom-full left-0 right-0 mb-2 bg-popover border border-border rounded-xl shadow-xl overflow-hidden z-50"
                >
                  <div className="p-2">
                    <NavLink
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-foreground hover:bg-secondary transition-all"
                    >
                      <User className="w-4 h-4" /> Mi Perfil
                    </NavLink>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-destructive hover:bg-secondary transition-all"
                    >
                      <LogOut className="w-4 h-4" /> Cerrar Sesion
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0f1520]/95 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-foreground text-[14px]">SportVision</span>
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Rugby</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] text-white ${
                isCoach
                  ? "bg-gradient-to-br from-primary to-primary/60"
                  : "bg-gradient-to-br from-accent to-accent/60"
              }`}
            >
              {currentUser?.avatar}
            </div>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:ml-[260px] pt-14 pb-20 lg:pt-0 lg:pb-0">
        <div className="p-3 sm:p-4 lg:p-8">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0f1520]/95 backdrop-blur-xl border-t border-border safe-area-pb">
        <div className="flex items-center justify-around px-1 py-1.5">
          {mobileMainTabs.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all min-w-[56px] ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`p-1 rounded-lg transition-all ${isActive ? "bg-primary/15" : ""}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px]">{item.label.split(" ")[0]}</span>
                </>
              )}
            </NavLink>
          ))}

          {/* More Menu Button */}
          <button
            onClick={() => setMoreMenuOpen(!moreMenuOpen)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all min-w-[56px] ${
              moreMenuOpen ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <div className={`p-1 rounded-lg transition-all ${moreMenuOpen ? "bg-primary/15" : ""}`}>
              <MoreHorizontal className="w-5 h-5" />
            </div>
            <span className="text-[10px]">Mas</span>
          </button>
        </div>
      </nav>

      {/* Mobile "More" Overlay */}
      <AnimatePresence>
        {moreMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setMoreMenuOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-0 left-0 right-0 bg-[#0f1520] border-t border-border rounded-t-3xl overflow-hidden"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 rounded-full bg-border" />
              </div>

              <div className="px-4 pb-2">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[14px] text-foreground">Menu</p>
                  <button onClick={() => setMoreMenuOpen(false)} className="p-1 text-muted-foreground">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Extra Nav Items */}
              <div className="px-3 pb-2 space-y-1">
                {mobileMoreTabs.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMoreMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground"
                      }`
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-[14px]">{item.label}</span>
                  </NavLink>
                ))}
              </div>

              {/* User Info + Logout */}
              <div className="px-3 pb-6 pt-2 border-t border-border mt-2">
                <div className="flex items-center gap-3 px-4 py-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-[12px] text-white shrink-0 ${
                      isCoach
                        ? "bg-gradient-to-br from-primary to-primary/60"
                        : "bg-gradient-to-br from-accent to-accent/60"
                    }`}
                  >
                    {currentUser?.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-foreground truncate">
                      {currentUser?.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {isCoach ? "Entrenador" : "Alumno"} - {currentUser?.team}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMoreMenuOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center justify-center gap-2 mt-2 px-4 py-3 rounded-xl bg-destructive/10 text-destructive text-[14px]"
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar Sesion
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
