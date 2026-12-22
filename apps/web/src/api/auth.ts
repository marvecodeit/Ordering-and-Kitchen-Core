import { Session, SignInMode } from "../types";

export type SignInErrorKind =
  | "missing"
  | "invalid"
  | "locked"
  | "network"
  | "server"
  | "wrong-screen-staff"
  | "wrong-screen-station";

export class SignInError extends Error {
  constructor(public readonly kind: SignInErrorKind) {
    super(kind);
    this.name = "SignInError";
  }
}

const USE_MOCK = import.meta.env.VITE_USE_MOCK_AUTH === "true";
const API_BASE: string = import.meta.env.VITE_API_URL ?? "";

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
      role: asText(u.role) ?? "",
      cafe: nameOf(u.cafe) ?? nameOf(u.outlet),
      station: nameOf(u.station),
    },
  };
}

/* ------------------------------------------------------------------ */
/* Mock, for building the screens before the backend login exists.     */
/* Turn on with VITE_USE_MOCK_AUTH=true. Never used otherwise.         */
/* ------------------------------------------------------------------ */

interface MockUser {
  name: string;
  role: string;
  cafe: string | null;
  station: string | null;
  active: boolean;
}

const MOCK_PASSWORD = "tableturn-demo";

const MOCK_USERS: Record<string, MockUser> = {
  "kp.cashier": {
    name: "Priya Nair",
    role: "Cashier",
    cafe: "Koregaon Park",
    station: null,
    active: true,
  },
  "admin.joshi": {
    name: "Aditi Joshi",
    role: "Administrator",
    cafe: null,
    station: null,
    active: true,
  },
  "viewer.kulkarni": {
    name: "Neha Kulkarni",
    role: "Viewer",
    cafe: null,
    station: null,
    active: true,
  },
  "kp.bar": {
    name: "Koregaon Park bar",
    role: "Barista",
    cafe: "Koregaon Park",
    station: "Bar",
    active: true,
  },
  "kp.kitchen": {
    name: "Koregaon Park kitchen",
    role: "Kitchen",
    cafe: "Koregaon Park",
    station: "Kitchen",
    active: true,
  },
  "left.staff": {
    name: "Former staff member",
    role: "Cashier",
    cafe: "Baner",
    station: null,
    active: false,
  },
};

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const failures = new Map<string, number[]>();

const STAFF_SESSION_MS = 12 * 60 * 60 * 1000;
const IST_OFFSET_MS = 330 * 60 * 1000;

/** The next 5 am in India Standard Time, as a timestamp. */
export function nextFiveAmIst(now: number): number {
  const ist = new Date(now + IST_OFFSET_MS);
  let t =
    Date.UTC(
      ist.getUTCFullYear(),
      ist.getUTCMonth(),
      ist.getUTCDate(),
      5,
      0,
      0,
    ) - IST_OFFSET_MS;
  if (t <= now) t += 24 * 60 * 60 * 1000;
  return t;
}

async function mockLogin(loginId: string, password: string): Promise<Session> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const id = loginId.trim().toLowerCase();
  if (!id || !password) throw new SignInError("missing");

  const now = Date.now();
  const recent = (failures.get(id) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_FAILURES) {
    failures.set(id, recent);
    throw new SignInError("locked");
  }

  const user = MOCK_USERS[id];
  if (!user || !user.active || password !== MOCK_PASSWORD) {
    failures.set(id, [...recent, now]);
    throw new SignInError("invalid");
  }

  failures.delete(id);
  const endsAt = user.station ? nextFiveAmIst(now) : now + STAFF_SESSION_MS;
  return {
    token: `mock-${id}-${now}`,
    expiresAt: new Date(endsAt).toISOString(),
    user: {
      name: user.name,
      role: user.role,
      cafe: user.cafe,
      station: user.station,
    },
  };
}
