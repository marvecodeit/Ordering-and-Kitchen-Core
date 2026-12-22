import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { SignInMode } from "../types";
import { SIGN_IN_COPY, SIGN_IN_MESSAGES } from "../config/signIn.config";
import { useSignInForm } from "../hooks/useSignInForm";
import { AuthLayout } from "../layouts/AuthLayout";
import { Alert } from "../components/Alert";
import { Link } from "react-router-dom";

interface Props {
  mode: SignInMode;
}

export function SignInPage({ mode }: Props) {
  const copy = SIGN_IN_COPY[mode];

  const {
    loginId,
    password,
    fieldErrors,
    error,
    busy,
    notice,
    idRef,
    passwordRef,
    updateLoginId,
    updatePassword,
    handleSubmit,
  } = useSignInForm(mode);

  return (
    <AuthLayout headline={copy.headline}>
      <form
        className="form"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={busy}
      >
        <p className="user__tag">{mode === "station" ? "Station" : "Staff"}</p>
        <h1 className="form__title">{copy.title}</h1>
        <p className="form_hint">{copy.hint}</p>

        {notice && !error && (
          <Alert variant="info" className="mb-5">
            {notice}{" "}
          </Alert>
        )}

        {error && (
          <Alert className="mb-5" variant="error">
            {SIGN_IN_MESSAGES[error]}
          </Alert>
        )}

        {/* Form fields would go here */}
        <Input
          ref={idRef}
          type="username"
          label="Login ID"
          name="loginId"
          placeholder="Enter login ID"
          autoComplete="username"
          value={loginId}
          onChange={(e) => updateLoginId(e.target.value)}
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
          autoComplete="current-password"
          value={password}
          onChange={(e) => updatePassword(e.target.value)}
          error={fieldErrors.password}
          disabled={busy}
        />
        <Button type="submit" isLoading={busy} loadingText="Signing in...">
          Sign in
        </Button>
        <p className="form__switch">
          {copy.switchText}{" "}
          {busy ? (
            <span className="opacity-60">{copy.switchLink} </span>
          ) : (
            <Link to={`/signin/${copy.other}`} className="">
              {copy.switchLink}{" "}
            </Link>
          )}
        </p>
      </form>
    </AuthLayout>
  );
}
