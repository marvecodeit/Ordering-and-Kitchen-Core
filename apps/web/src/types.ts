export type SignInMode = "staff" | "station";

export type UserRole =
  | "Administrator"
  | "Cafe Manager"
  | "Cashier"
  | "Barista"
  | "Kitchen"
  | "Head Barista"
  | "Viewer";

export interface SessionUser {
  name: string;
  role: UserRole;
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

export interface Cafe {
  id: string;
  name: string;
  code: string;
  active: boolean;
}

export interface Cafe {
  id: string;
  name: string;
  code: string;
  active: boolean;
}
