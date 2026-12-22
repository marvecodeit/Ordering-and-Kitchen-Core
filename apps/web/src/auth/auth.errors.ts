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
