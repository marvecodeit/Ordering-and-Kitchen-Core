export type SignInMode = "staff" | "station";

export interface SessionUser {
  name: string;
  role: string;
  /** null means the person works across all cafes */
  cafe: string | null;
  /** set only for bar and kitchen screen logins */
  station: string | null;
}

export interface Session {
  token: string;
  /** ISO time when the session ends */
  expiresAt: string;
  user: SessionUser;
}
