import { FormEvent, useRef, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import type { SignInMode } from "../types";
import { SignInError, SignInErrorKind } from "../auth/auth.errors";

interface FieldErrors {
  loginId?: string;
  password?: string;
}

export function useSignInForm(mode: SignInMode) {
  const { signIn, notice } = useAuth();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [error, setError] = useState<SignInErrorKind | null>(null);
  const [busy, setBusy] = useState(false);

  const idRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function updateLoginId(value: string) {
    setLoginId(value);

    setFieldErrors((prev) => ({
      ...prev,
      loginId: undefined,
    }));

    setError(null);
  }

  function updatePassword(value: string) {
    setPassword(value);

    setFieldErrors((prev) => ({
      ...prev,
      password: undefined,
    }));

    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy) return;

    const problems: FieldErrors = {};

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

      // Wait until the disabled input becomes enabled.
      requestAnimationFrame(() => {
        passwordRef.current?.focus();
      });
    } finally {
      setBusy(false);
    }
  }

  return {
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
  };
}
