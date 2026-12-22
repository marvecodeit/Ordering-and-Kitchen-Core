import { useId, useState } from "react";
import type { InputHTMLAttributes, Ref } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputType = "username" | "password";

interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label: string;
  type?: InputType;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  type = "username",
  error,
  id,
  className = "",
  autoComplete,
  ref,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();

  const inputId = id ?? generatedId;

  const isPassword = type === "password";

  const inputType = isPassword ? (showPassword ? "text" : "password") : "text";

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
          <button
            type="button"
            className="absolute right-1.5 top-2.5 flex min-h-10 min-w-16 items-center justify-center text-plum-700 bg-transparent border-none cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            disabled={props.disabled}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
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
