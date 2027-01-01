import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { PasswordToggle } from "./PasswordToggle";

type InputSize = "sm" | "md" | "lg";
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hideLabel?: boolean;
  leadingIcon?: ReactNode;
  inputSize?: InputSize;
  inputClassName?: string;
  noMargin?: boolean;
}

const baseStyles = `w-full rounded-md border bg-transparent p text-sm text-ink placeholder:text-ink-soft/70 outline-none transition-all duration-200 focus-visible:border-plum-700 focus-visible:ring-1 focus-visible:ring-plum-700 disabled:cursor-not-allowed disabled:opacity-60`;

const sizes: Record<InputSize, string> = {
  sm: "min-h-9 px-3 py-2",
  md: "min-h-11 px-3.5 py-2.5",
  lg: "min-h-[52px] px-3.5 py-3.5",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    type = "text",
    error,
    id,
    className = "",
    autoComplete,
    inputSize = "lg",
    inputClassName,
    hideLabel = false,
    leadingIcon,
    noMargin = false,
    ...props
  },
  ref,
) {
  const [showPassword, setShowPassword] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isPassword = type === "password";

  const inputType = isPassword && showPassword ? "text" : type;

  const describeBy = [
    props["aria-describedby"],
    error ? `${inputId}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`font-inter ${noMargin ? "" : "mb-5"} ${className} `}>
      <label
        htmlFor={inputId}
        className={
          hideLabel ? "sr-only" : "mb-2 block text-sm font-medium text-ink "
        }
      >
        {label}
      </label>
      <div className="relative ">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute left-3
              top-1/2 -translate-y-1/2
              text-ink-soft
            "
          >
            {leadingIcon}
          </span>
        )}

        <input
          {...props}
          ref={ref}
          id={inputId}
          type={inputType}
          className={`${baseStyles} ${sizes[inputSize]} ${leadingIcon ? "pl-10" : ""} ${isPassword ? "pr-16" : ""} ${error ? "border-danger" : "border-line"} ${inputClassName} `}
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
