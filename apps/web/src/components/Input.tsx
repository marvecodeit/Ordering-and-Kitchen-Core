import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, Ref } from "react";
import { PasswordToggle } from "./PasswordToggle";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, type = "text", error, id, className = "", autoComplete, ...props },
  ref,
) {
  const [showPassword, setShowPassword] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isPassword = type === "password";

  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className={`mb-5 font-inter ${className} `}>
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-ink "
      >
        {label}
      </label>
      <div className="relative ">
        <input
          {...props}
          ref={ref}
          id={inputId}
          type={inputType}
          className={`w-full min-h-[52] rounded-md border bg-transparent px-3.5 py-3.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none transition-all duration-200 focus-visible:border-plum-700 focus-visible:ring-1 focus-visible:ring-plum-700 disabled:cursor-not-allowed disabled:opacity-60 ${isPassword ? "pr-16" : ""} ${error ? "border-danger" : "border-line"} `}
          autoComplete={
            autoComplete ?? (isPassword ? "current-password" : "username")
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />

        {isPassword && (
          <PasswordToggle
            visible={showPassword}
            onToggle={() => {
              setShowPassword((prev) => !prev);
              setHasInteracted(true);
            }}
            onBlur={() => {
              setShowPassword(false);
              setHasInteracted(false);
            }}
            disabled={props.disabled}
            hasInteract={hasInteracted}
          />
        )}
      </div>

      {error && (
        <p id={`${inputId}-error`} className="mt-2 font-medium text-danger">
          {error}{" "}
        </p>
      )}
    </div>
  );
});
