import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "quiet" | "ghost" | "soft";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  loadingText?: string;
}

const baseStyles = `
  inline-flex items-center justify-center gap-2
  rounded-md font-semibold cursor-pointer shrink-0 whitespace-nowrap
  transition-colors duration-200
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-plum-600
  disabled:opacity-60
  disabled:cursor-not-allowed
`;

const variants: Record<ButtonVariant, string> = {
  primary: `
    border border-transparent
    bg-plum-700 text-cream-50
    enabled:hover:bg-plum-600
    enabled:active:bg-plum-900
  `,

  quiet: `
    border border-plum-700
    bg-transparent text-plum-700
    enabled:hover:bg-plum-700
    enabled:hover:text-cream-50
  `,

  ghost: `
    border border-transparent
    bg-transparent text-ink
    enabled:hover:bg-cream-100
  `,

  soft: `
    border border-transparent
    bg-notice-bg text-plum-700
    enabled:hover:bg-plum-700
    enabled:hover:text-cream-50
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-8 px-3 py-1.5 text-xs",
  md: "min-h-10 px-3 py-2 text-sm",
  lg: "min-h-[52px] px-4 py-3.5 text-sm",
};

export function Button({
  children,
  variant = "primary",
  size = "lg",
  fullWidth = true,
  isLoading = false,
  loadingText = "Loading...",
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : "w-auto"} ${className}`}
      aria-busy={isLoading}
    >
      {isLoading ? loadingText : children}
    </button>
  );
}
