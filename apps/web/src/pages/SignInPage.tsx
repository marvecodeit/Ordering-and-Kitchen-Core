import { FormEvent, useRef, useState } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { SignInError, SignInErrorKind } from "../api/auth";
import { SignInMode } from "../types";
import { useAuth } from "../auth/AuthContext";

const MESSAGES: Record<SignInErrorKind, string> = {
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

const COPY: Record<
  SignInMode,
  {
    headline: string;
    title: string;
    hint: string;
    other: SignInMode;
    switchText: string;
    switchLink: string;
  }
> = {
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

const messageBase = "mb-5 rounded-lg border-2 px-3.5 py-3 font-medium";

interface Props {
  mode: SignInMode;
  onModeChange: (mode: SignInMode) => void;
}

export function SignInPage({ mode, onModeChange }: Props) {
  const { signIn, notice } = useAuth();
  const copy = COPY[mode];

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState<{
    loginId?: string;
    password?: string;
  }>({});

  const [error, setError] = useState<SignInErrorKind | null>(null);
  const [busy, setBusy] = useState(false);

  const idRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy) return;

    const problems: {
      loginId?: string;
      password?: string;
    } = {};

    if (!loginId.trim()) {
      problems.loginId = "Enter your login ID.";
    }
    if (!password) {
      problems.password = "Enter your password.";
    }

    setFieldErrors(problems);
    setError(null);

    if (problems.loginId) {
      idRef.current?.focus();
      return;
    }
    if (problems.password) {
      passwordRef.current?.focus();
      return;
    }

    setBusy(true);

    try {
      await signIn(loginId.trim(), password, mode);
    } catch (error) {
      setError(error instanceof SignInError ? error.kind : "server");
      setPassword("");
      passwordRef.current?.focus();
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="signin">
      <aside className="brand">
        <img src="/images/pouring-kettle.png" alt="Pouring Kettle" />
        <div>
          <p className="brand__name">TableTurn</p>
          <p className="brand__headline">{copy.headline}</p>
        </div>
      </aside>

      <section className="signin__panel">
        <form
          className="form"
          onSubmit={handleSubmit}
          noValidate
          aria-busy={busy}
        >
          <p className="user__tag">
            {mode === "station" ? "Station" : "Staff"}
          </p>
          <h1 className="form__title">{copy.title}</h1>
          <p className="form_hint">{copy.hint}</p>

          {notice && !error && (
            <p className={`${messageBase} `} role="status">
              {notice}{" "}
            </p>
          )}

          {error && (
            <p className={`${messageBase} `} role="alert">
              {MESSAGES[error]}
            </p>
          )}

          {/* Form fields would go here */}
          <Input
            ref={idRef}
            type="username"
            label="Login ID"
            name="loginId"
            placeholder="Enter login ID"
            value={loginId}
            onChange={(e) => {
              setLoginId(e.target.value);

              if (fieldErrors.loginId) {
                setFieldErrors((prev) => ({
                  ...prev,
                  loginId: undefined,
                }));
              }
            }}
            error={fieldErrors.loginId}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            disabled={busy}
          />
          <Input
            ref={passwordRef}
            type="password"
            label="Password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);

              if (fieldErrors.password) {
                setFieldErrors((prev) => ({
                  ...prev,
                  password: undefined,
                }));
              }
            }}
            error={fieldErrors.password}
            disabled={busy}
          />
          <Button type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </Button>
          <p className="form__switch">
            {copy.switchText}{" "}
            <a
              href={`#${copy.other}`}
              className="form__switch-link"
              onClick={(e) => {
                e.preventDefault();
                onModeChange(copy.other);
              }}
            >
              {copy.switchLink}
            </a>
          </p>
        </form>
      </section>
    </main>
  );
}
