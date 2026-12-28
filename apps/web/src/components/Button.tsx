import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "quiet";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  isLoading?: boolean;
  loadingText?: string;
}

const baseStyles =
  "w-full min-h-[52px] rounded-md px-4 py-3.5 text-sm font-semibold cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600 disabled:opacity-60 disabled:cursor-not-allowed ";

const variants: Record<ButtonVariant, string> = {
  primary: `border border-transparent bg-plum-700 text-cream-50 hover:bg-plum-600 active:bg-plum-900 `,
  quiet: `border border-plum-700 bg-transparent text-plum-700 hover:bg-plum-700 hover:text-cream-50 `,
};

export function Button({
  children,
  variant = "primary",
  isLoading = false,
  loadingText = "Loading...",
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? loadingText : children}
    </button>
  );
}
