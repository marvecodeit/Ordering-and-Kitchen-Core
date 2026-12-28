import { SignInErrorKind } from "../auth/auth.errors";
import { SignInMode } from "../types";

interface SignInCopy {
  headline: string;
  title: string;
  hint: string;
  other: SignInMode;
  switchText: string;
  switchLink: string;
}

export const SIGN_IN_COPY: Record<SignInMode, SignInCopy> = {
  staff: {
    headline: "The Shift starts here.",
    title: "Staff sign-in",
    hint: "Use the login details your cafe manager gave you.",
    other: "station",
    switchText: "On a bar or kitchen screen?",
    switchLink: "Use station sign-in",
  },
  station: {
    headline: "Ready for the shift.",
    title: "Station sign-in",
    hint: "Sign in once a day. The screen stays signed in during service.",
    other: "staff",
    switchText: "Signing in as a person?",
    switchLink: "Use staff sign-in",
  },
};

export const SIGN_IN_MESSAGES: Record<SignInErrorKind, string> = {
  missing: "Enter your login ID and password.",
  invalid: "The login ID or password is not right, Check both and try again.",
  locked:
    "Too many attempts. Wait 15 minutes, then try again or ask confirm from your cafe manager.",
  network: "TableTurn cannot be reached. Check the Wi-Fi and try again.",
  server: "Something went wrong on our side. Try again in a moment.",
  "wrong-screen-staff":
    "This login belongs to a bar or kitchen screen. Use station sign-in instead.",
  "wrong-screen-station":
    "This login belongs to a person. Use staff sign-in instead.",
};
