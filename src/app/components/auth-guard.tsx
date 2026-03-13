import { useUser } from "./user-context";
import { LoginPage } from "./login-page";
import { Outlet } from "react-router";
import { RootLayout } from "./root-layout";

export function AuthGuard() {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return <RootLayout />;
}
