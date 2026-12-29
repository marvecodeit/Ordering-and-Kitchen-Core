import { HTMLAttributes, ReactNode } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
}

const baseStyles = `
  inline-flex items-center justify-center
  rounded-full px-3 py-1
  text-[10px] font-semibold
  uppercase tracking-widest
`;

const variants: Record<BadgeVariant, string> = {
  default: "bg-notice-bg text-plum-700",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-danger-bg text-danger",
  info: "bg-blue-100 text-blue-800",
};

export function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
