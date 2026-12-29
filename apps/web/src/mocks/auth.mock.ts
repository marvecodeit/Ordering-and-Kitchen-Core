/* ------------------------------------------------------------------ */
/* Mock, for building the screens before the backend login exists.     */
/* Turn on with VITE_USE_MOCK_AUTH=true. Never used otherwise.         */
/* ------------------------------------------------------------------ */

import { SignInError } from "../auth/auth.errors";
import { Session, SessionUser } from "../types";
import { nextFiveAmIst } from "../utils/date";

interface MockUser extends SessionUser {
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
  "kp.manager": {
    name: "Riya Patil",
    role: "Cafe Manager",
    cafe: "Koregaon Park",
    station: null,
    active: true,
  },

  "head.shaikh": {
    name: "Mr. Shaikh",
    role: "Head Barista",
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

export async function mockLogin(
  loginId: string,
  password: string,
): Promise<Session> {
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
