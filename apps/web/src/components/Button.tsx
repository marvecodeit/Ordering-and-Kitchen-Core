import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "quiet";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  isLoading?: boolean;
  loadingText?: string;
}

const baseStyles =
  "w-full min-h-[52px] py-[18px] text-sm font-semibold border-none rounded-lg cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-plum-600 md:text-base ";

const variants: Record<ButtonVariant, string> = {
  primary: "text-cream-50 bg-plum-700  hover:bg-plum-600",
  quiet:
    "text-plum-700 bg-transparent border-1 border-solid border-plum-700 hover:text-cream-50 hover:bg-plum-700",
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
