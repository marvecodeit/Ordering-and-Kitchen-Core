import { useId, useState } from "react";
import type { InputHTMLAttributes, Ref } from "react";
import { PasswordToggle } from "./PasswordToggle";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  type = "text",
  error,
  id,
  className = "",
  autoComplete,
  ref,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isPassword = type === "password";

  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className={`mb-5 font-inter ${className} `}>
      <label htmlFor={inputId} className="block mb-1.5 font-semibold text-ink ">
        {label}
      </label>
      <div className="relative flex items-center justify-center ">
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          className={`w-full min-h-[52] px-3.5 py-4 text-ink bg-cream-50 border-2 border-line rounded-lg outline-none transition-colors duration-200 ease-in-out focus-visible:border-plum-600 focus-visible:ring-2 focus-visible:ring-plum-600/20 disabled:opacity-70 disabled:cursor-not-allowed ${isPassword ? "pr-20" : ""} ${error ? "border-danger" : "border-line"} `}
          autoComplete={
            autoComplete ?? (isPassword ? "current-password" : "username")
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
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
}
