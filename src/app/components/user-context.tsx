import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "coach" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  sport: string;
  team?: string;
  position?: string;
  bio?: string;
  sessionsCount?: number;
  rating?: number;
  joinDate: string;
}

export const coaches: User[] = [
  {
    id: "coach-1",
    name: "Carlos Rodriguez",
    email: "c.rodriguez@sportvision.com",
    role: "coach",
    avatar: "CR",
    sport: "Rugby",
    team: "Los Pumas Academy",
    bio: "Ex jugador profesional. 15 anos de experiencia entrenando formativas. Especialista en scrum y tactica defensiva.",
    sessionsCount: 48,
    rating: 4.9,
    joinDate: "2024-01-15",
  },
  {
    id: "coach-2",
    name: "Maria Gonzalez",
    email: "m.gonzalez@sportvision.com",
    role: "coach",
    avatar: "MG",
    sport: "Rugby",
    team: "Jaguares XV",
    bio: "Entrenadora de backs. Especialista en linea de ataque, kicks tacticos y jugadas a balon parado.",
    sessionsCount: 35,
    rating: 4.8,
    joinDate: "2024-03-20",
  },
  {
    id: "coach-3",
    name: "Juan Martinez",
    email: "j.martinez@sportvision.com",
    role: "coach",
    avatar: "JM",
    sport: "Rugby",
    team: "Ceibos Rugby",
    bio: "Preparador fisico y entrenador de forwards. Especializado en lineout, maul y ruck.",
    sessionsCount: 29,
    rating: 4.7,
    joinDate: "2024-06-10",
  },
];

export const students: User[] = [
  {
    id: "student-1",
    name: "Martin Lopez",
    email: "m.lopez@rugby.com",
    role: "student",
    avatar: "ML",
    sport: "Rugby",
    position: "Fullback (15)",
    team: "Los Pumas Academy",
    joinDate: "2025-01-10",
    sessionsCount: 24,
  },
  {
    id: "student-2",
    name: "Sofia Garcia",
    email: "s.garcia@rugby.com",
    role: "student",
    avatar: "SG",
    sport: "Rugby",
    position: "Fly-half (10)",
    team: "Las Yaguarete",
    joinDate: "2025-02-15",
    sessionsCount: 18,
  },
  {
    id: "student-3",
    name: "Lucas Fernandez",
    email: "l.fernandez@rugby.com",
    role: "student",
    avatar: "LF",
    sport: "Rugby",
    position: "Hooker (2)",
    team: "Los Pumas Academy",
    joinDate: "2025-01-20",
    sessionsCount: 31,
  },
  {
    id: "student-4",
    name: "Valentina Ruiz",
    email: "v.ruiz@rugby.com",
    role: "student",
    avatar: "VR",
    sport: "Rugby",
    position: "Wing (11)",
    team: "Las Yaguarete",
    joinDate: "2025-03-05",
    sessionsCount: 15,
  },
  {
    id: "student-5",
    name: "Mateo Diaz",
    email: "m.diaz@rugby.com",
    role: "student",
    avatar: "MD",
    sport: "Rugby",
    position: "Lock (4)",
    team: "Ceibos Rugby",
    joinDate: "2025-04-12",
    sessionsCount: 22,
  },
  {
    id: "student-6",
    name: "Camila Torres",
    email: "c.torres@rugby.com",
    role: "student",
    avatar: "CT",
    sport: "Rugby",
    position: "Scrum-half (9)",
    team: "Las Yaguarete",
    joinDate: "2025-02-28",
    sessionsCount: 27,
  },
  {
    id: "student-7",
    name: "Santiago Mora",
    email: "s.mora@rugby.com",
    role: "student",
    avatar: "SM",
    sport: "Rugby",
    position: "Flanker (7)",
    team: "Los Pumas Academy",
    joinDate: "2025-05-01",
    sessionsCount: 19,
  },
  {
    id: "student-8",
    name: "Isabella Cruz",
    email: "i.cruz@rugby.com",
    role: "student",
    avatar: "IC",
    sport: "Rugby",
    position: "Centre (13)",
    team: "Las Yaguarete",
    joinDate: "2025-03-15",
    sessionsCount: 21,
  },
  {
    id: "student-9",
    name: "Tomas Alvarez",
    email: "t.alvarez@rugby.com",
    role: "student",
    avatar: "TA",
    sport: "Rugby",
    position: "Number 8 (8)",
    team: "Ceibos Rugby",
    joinDate: "2025-06-01",
    sessionsCount: 14,
  },
  {
    id: "student-10",
    name: "Julieta Romero",
    email: "j.romero@rugby.com",
    role: "student",
    avatar: "JR",
    sport: "Rugby",
    position: "Prop (1)",
    team: "Las Yaguarete",
    joinDate: "2025-04-20",
    sessionsCount: 16,
  },
];

interface UserContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  allCoaches: User[];
  allStudents: User[];
  isLoggedIn: boolean;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const logout = () => setCurrentUser(null);

  return (
    <UserContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        allCoaches: coaches,
        allStudents: students,
        isLoggedIn: !!currentUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
