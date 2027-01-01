import { SignInError } from "../auth/auth.errors";
import { mockLogin } from "../mocks/auth.mock";
import { Session, SignInMode } from "../types";

const USE_MOCK =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_AUTH === "true";
const API_BASE: string = import.meta.env.VITE_API_URL ?? "";

// console.log("Mock environment:", import.meta.env.VITE_USE_MOCK_AUTH);
// console.log("Mock enabled:", USE_MOCK);
// console.log("API Base:", API_BASE);

/**
 * Staff and station screens call the same address: POST /api/v1/auth/login.
 * A station login is a user that has a station; the screen only checks that the person is on the right form.
 */

export async function login(
  loginId: string,
  password: string,
  mode: SignInMode,
): Promise<Session> {
  const session = USE_MOCK
    ? await mockLogin(loginId, password)
    : await apiLogin(loginId, password);

  if (mode === "staff" && session.user.station) {
    throw new SignInError("wrong-screen-staff");
  }
  if (mode === "station" && !session.user.station) {
    throw new SignInError("wrong-screen-station");
  }
  return session;
}

/* ------------------------------------------------------------------ */
/* Real API                                                            */
/* ------------------------------------------------------------------ */

async function apiLogin(loginId: string, password: string): Promise<Session> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // TO CONFIRM with the backend owner: the request field names.
      body: JSON.stringify({ loginId, password }),
    });
  } catch {
    throw new SignInError("network");
  }

  if (res.status === 400) throw new SignInError("missing");
  if (res.status === 401) throw new SignInError("invalid"); // also a switched-off user
  if (res.status === 429) throw new SignInError("locked");
  if (!res.ok) throw new SignInError("server");

  try {
    return toSession(await res.json());
  } catch {
    throw new SignInError("server");
  }
}

type Json = Record<string, unknown>;
const asObject = (v: unknown): Json =>
  v && typeof v === "object" ? (v as Json) : {};
const asText = (v: unknown): string | null =>
  typeof v === "string" && v ? v : null;
const nameOf = (v: unknown): string | null =>
  asText(v) ?? asText(asObject(v).name) ?? asText(asObject(v).text);

/**
 * The one place that reads the login response. If the backend response
 * shape differs from this, change only this function.
 * TO CONFIRM with the backend owner: token, expiresAt and user fields.
 */
function toSession(data: unknown): Session {
  const d = asObject(data);
  const u = asObject(d.user);
  const token = asText(d.token) ?? asText(d.accessToken);
  const expiresAt = asText(d.expiresAt);
  if (!token || !expiresAt) throw new Error("Unexpected sign-in response");

  return {
    token,
    expiresAt,
    user: {
      name: asText(u.name) ?? asText(u.loginId) ?? "Signed in",
      role: (asText(u.role) ?? "") as Session["user"]["role"],
      cafe: nameOf(u.cafe) ?? nameOf(u.outlet),
      station: nameOf(u.station),
    },
  };
}
