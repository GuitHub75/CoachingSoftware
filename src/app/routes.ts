import { createBrowserRouter } from "react-router";
import { AuthGuard } from "./components/auth-guard";
import { Dashboard } from "./components/dashboard";
import { VirtualTraining } from "./components/virtual-training";
import { AIProduction } from "./components/ai-production";
import { SessionLibrary } from "./components/session-library";
import { UsersPage } from "./components/users-page";
import { ProfilePage } from "./components/profile-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AuthGuard,
    children: [
      { index: true, Component: Dashboard },
      { path: "training", Component: VirtualTraining },
      { path: "production", Component: AIProduction },
      { path: "library", Component: SessionLibrary },
      { path: "users", Component: UsersPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);
