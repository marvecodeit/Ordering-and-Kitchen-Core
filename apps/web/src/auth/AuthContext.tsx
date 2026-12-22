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

const STORAGE_KEY = "tableturn.session";
const MAX_TIMER_MS = 2_147_483_647; // The Timer session - subject to change

interface AuthValue {
  session: Session | null;
  /** a message to show on the sign-in screen, such as "session ended" */
  notice: string | null;
  signIn: (
    loginId: string,
    password: string,
    mode: SignInMode,
  ) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

function readStored(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Session;
    return new Date(stored.expiresAt).getTime() > Date.now() ? stored : null;
  } catch {
    return null;
  }
}

function store(session: Session | null) {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: the session lasts until the page closes */
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(readStored);
  const [notice, setNotice] = useState<string | null>(null);

  // End the session on its own when it runs out.
  useEffect(() => {
    if (!session) return;
    const wait = new Date(session.expiresAt).getTime() - Date.now();
    const timer = window.setTimeout(
      () => {
        store(null);
        setSession(null);
        setNotice("Your session has ended. Sign in again");
      },
      Math.min(Math.max(wait, 0), MAX_TIMER_MS),
    );
    return () => window.clearTimeout(timer);
  }, [session]);

  const signIn = useCallback(
    async (loginId: string, password: string, mode: SignInMode) => {
      const next = await login(loginId, password, mode);
      store(next);
      setSession(next);
      setNotice(null);
    },
    [],
  );

  const signOut = useCallback(() => {
    store(null);
    setSession(null);
    setNotice(null);
  }, []);

  const value = useMemo(
    () => ({ session, notice, signIn, signOut }),
    [session, notice, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
