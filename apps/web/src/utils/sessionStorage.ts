import { Session, SignInMode } from "../types";

const STORAGE_KEY = "tableturn.session";
const MODE_KEY = "tableturn.signinMode";

export function readStoredSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Session;

    if (
      !stored?.token ||
      !stored?.user ||
      !(new Date(stored.expiresAt).getTime() > Date.now())
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return stored;
  } catch {
    return null;
  }
}

export function storeSession(session: Session | null) {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: the session lasts until the page closes */
  }
}

export function readSignInMode(): SignInMode {
  try {
    return localStorage.getItem(MODE_KEY) === "station" ? "station" : "staff";
  } catch {
    return "staff";
  }
}

export function storeSignInMode(mode: SignInMode) {
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    /* storage unavailable: the session lasts until the page closes */
  }
}
