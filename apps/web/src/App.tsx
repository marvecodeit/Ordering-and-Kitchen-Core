import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { HomePage } from "./pages/HomePage";
import { SignInPage } from "./pages/SignInPage";
import { SignInMode } from "./types";

const modeFromHash = (): SignInMode =>
  window.location.hash === "#station" ? "station" : "staff";

function Shell() {
  const { session } = useAuth();
  const [mode, setMode] = useState<SignInMode>(modeFromHash);

  // A bar or kitchen screen can bookmark #station and open straight to it.
  useEffect(() => {
    const onHashChange = () => setMode(modeFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (session) return <HomePage />;

  return (
    <SignInPage
      key={mode}
      mode={mode}
      onModeChange={(next) => {
        window.location.hash = next;
        setMode(next);
      }}
    />
  );
}

export function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
