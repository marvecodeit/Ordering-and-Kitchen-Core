import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Session, SignInMode } from "../types";
import { login } from "../api/auth";
import {
  readSignInMode,
  readStoredSession,
  storeSession,
  storeSignInMode,
} from "../utils/sessionStorage";

const MAX_TIMER_MS = 2_147_483_647; // The Timer session - subject to change

interface AuthValue {
  session: Session | null;
  /** a message to show on the sign-in screen, such as "session ended" */
  notice: string | null;
  lastMode: SignInMode;

  signIn: (
    loginId: string,
    password: string,
    mode: SignInMode,
  ) => Promise<void>;

  signOut: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(readStoredSession);
  const [notice, setNotice] = useState<string | null>(null);
  const [lastMode, setLastMode] = useState<SignInMode>(() =>
    session ? (session.user.station ? "station" : "staff") : readSignInMode(),
  );

  const clearSession = useCallback((message: string | null = null) => {
    storeSession(null);
    setSession(null);
    setNotice(message);
  }, []);

  // End the session on its own when it runs out.
  useEffect(() => {
    if (!session) return;
    let timer: number;

    function checkExpiration() {
      window.clearTimeout(timer);

      const remaining = new Date(session!.expiresAt).getTime() - Date.now();

      if (!Number.isFinite(remaining) || remaining <= 0) {
        clearSession("Your Session has ended. Sign in again.");
        return;
      }

      timer = window.setTimeout(
        checkExpiration,
        Math.min(remaining, MAX_TIMER_MS),
      );
    }

    checkExpiration();

    window.addEventListener("focus", checkExpiration);

    document.addEventListener("visibilitychange", checkExpiration);

    return () => {
      window.clearTimeout(timer);

      window.removeEventListener("focus", checkExpiration);

      document.removeEventListener("visibilitychange", checkExpiration);
    };
  }, [session, clearSession]);

  const signIn = useCallback(
    async (loginId: string, password: string, mode: SignInMode) => {
      const next = await login(loginId, password, mode);
      storeSession(next);
      storeSignInMode(mode);

      setLastMode(mode);
      setSession(next);
      setNotice(null);
    },
    [],
  );

  const signOut = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = useMemo(
    () => ({ session, notice, lastMode, signIn, signOut }),
    [session, notice, lastMode, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
